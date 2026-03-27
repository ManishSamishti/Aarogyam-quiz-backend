//server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { MongoClient } = require('mongodb');
const path = require('path');

const app = express();
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://aarogyam.io:5038",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

let db;
let participantCount = 0;
// Map to store new socket.id to existing Employee_Master.socketId
const socketMap = new Map();

async function connectToMongo() {
  try {
    await client.connect();
    db = client.db('quizdb');
    console.log('Connected to MongoDB at:', new Date().toISOString());

    const employeeCollection = db.collection('Employee_Master');
    participantCount = await employeeCollection.countDocuments({ FLAG: 'Registered' });
    console.log('Initial participant count from DB:', participantCount, 'at', new Date().toISOString());
    io.emit('participantCount', participantCount);

    const collections = await db.listCollections().toArray();
    console.log('Available collections:', collections.map(c => c.name), 'at', new Date().toISOString());

    const responseMasterCollection = db.collection('Response_Master');
    const collectionNames = collections.map(c => c.name);
    if (!collectionNames.includes('Response_Master')) {
      await db.createCollection('Response_Master');
      console.log('Created Response_Master collection at:', new Date().toISOString());
    }

    const responseIndexes = await responseMasterCollection.indexes();
    if (!responseIndexes.some(index => index.key && index.key.Socket_ID === 1 && index.key.Question_ID === 1)) {
      await responseMasterCollection.createIndex(
        { Socket_ID: 1, Question_ID: 1 },
        { name: 'Socket_ID_Question_ID_1' }
      );
      console.log('Created index on Response_Master: Socket_ID_Question_ID_1 at:', new Date().toISOString());
    }

    const questionsCollection = db.collection('questions');
    const questionIndexes = await questionsCollection.indexes();
    if (!questionIndexes.some(index => index.key && index.key.question_id === 1)) {
      await questionsCollection.createIndex(
        { question_id: 1 },
        { unique: true, name: 'question_id_1' }
      );
      console.log('Created index on questions: question_id_1 at:', new Date().toISOString());
    }

    const employeeIndexes = await employeeCollection.indexes();
    if (!employeeIndexes.some(index => index.key && index.key.email === 1)) {
      await employeeCollection.createIndex(
        { email: 1 },
        { unique: true, name: 'email_1' }
      );
      console.log('Created index on Employee_Master: email_1 at:', new Date().toISOString());
    }

    setInterval(async () => {
      try {
        const count = await employeeCollection.countDocuments({ FLAG: 'Registered' });
        if (count !== participantCount) {
          participantCount = count;
          console.log('Synced participantCount from DB:', participantCount, 'at', new Date().toISOString());
          io.emit('participantCount', participantCount);
        }
      } catch (err) {
        console.error('Error syncing participant count:', err, 'at', new Date().toISOString());
      }
    }, 60000);
  } catch (err) {
    console.error('MongoDB connection error:', err, 'at', new Date().toISOString());
    process.exit(1);
  }
}

async function generateResponseId(questionId, optionName) {
  try {
    const questionCollection = db.collection('questions');
    const question = await questionCollection.findOne({ question_id: questionId });
    if (!question) {
      throw new Error(`Question ${questionId} not found`);
    }
    const option = question.options.find(opt => opt.name === optionName);
    if (!option) {
      throw new Error(`Option ${optionName} not found for question ${questionId}`);
    }
    return `${questionId}${option.option_id}`;
  } catch (err) {
    console.error('Error generating Response_ID for question:', questionId, 'option:', optionName, err, 'at', new Date().toISOString());
    throw err;
  }
}

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id, 'at', new Date().toISOString());
  socket.emit('participantCount', participantCount);

  socket.on('fetchParticipantCount', async () => {
    try {
      const employeeCollection = db.collection('Employee_Master');
      const count = await employeeCollection.countDocuments({ FLAG: 'Registered' });
      socket.emit('participantCount', count);
    } catch (err) {
      console.error('Error fetching participant count:', err, 'at', new Date().toISOString());
      socket.emit('error', 'Failed to fetch participant count');
    }
  });

  socket.on('fetchQuestions', async () => {
    try {
      const questionCollection = db.collection('questions');
      const questions = await questionCollection.find().toArray();
      if (questions.length === 0) {
        socket.emit('error', 'No questions found in the database');
        return;
      }
      socket.emit('questionsData', questions);
    } catch (err) {
      console.error('Error fetching questions:', err, 'at', new Date().toISOString());
      socket.emit('error', 'Failed to fetch questions');
    }
  });

  socket.on('endQuiz', async () => {
    try {
      const questionCollection = db.collection('questions');
      await questionCollection.updateMany(
        {},
        { $set: { flag: 'inactive' } }
      );
      const updatedQuestions = await questionCollection.find().toArray();
      io.emit('questionsData', updatedQuestions);
      console.log('Quiz ended, all questions set to inactive at:', new Date().toISOString());
    } catch (err) {
      console.error('Error ending quiz:', err, 'at', new Date().toISOString());
      socket.emit('error', 'Failed to end quiz');
    }
  });

  socket.on('restartQuiz', async () => {
    try {
      const questionCollection = db.collection('questions');
      const questions = await questionCollection.find().sort({ question_id: 1 }).toArray();
      if (questions.length === 0) {
        socket.emit('error', 'No questions available');
        return;
      }
      // Set first to active, others inactive
      await questionCollection.updateMany(
        { question_id: { $ne: questions[0].question_id } },
        { $set: { flag: 'inactive' } }
      );
      await questionCollection.updateOne(
        { question_id: questions[0].question_id },
        { $set: { flag: 'active' } }
      );
      const updatedQuestions = await questionCollection.find().toArray();
      io.emit('questionsData', updatedQuestions);
      console.log('Quiz restarted, first question set to active at:', new Date().toISOString());
    } catch (err) {
      console.error('Error restarting quiz:', err, 'at', new Date().toISOString());
      socket.emit('error', 'Failed to restart quiz');
    }
  });

  socket.on('fetchUserResponse', async ({ questionId }) => {
    try {
      const responseMasterCollection = db.collection('Response_Master');
      // Use mapped socketId or current socket.id if not mapped
      const effectiveSocketId = socketMap.get(socket.id) || socket.id;
      const response = await responseMasterCollection.findOne({
        Question_ID: questionId,
        Socket_ID: effectiveSocketId,
      });
      socket.emit('userResponse', { questionId, response: response ? response.Response_Desc : null });
    } catch (err) {
      console.error('Error fetching user response:', err, 'at', new Date().toISOString());
      socket.emit('error', 'Failed to fetch user response');
    }
  });

  socket.on('switchQuestion', async ({ from, to }) => {
    try {
      const questionCollection = db.collection('questions');
      const questions = await questionCollection.find().toArray();
      if (!questions || questions.length === 0) {
        socket.emit('error', 'No questions available in the database');
        return;
      }
      if (typeof from !== 'number' || from < 0 || from >= questions.length) {
        socket.emit('error', 'Invalid from index');
        return;
      }
      if (typeof to !== 'number' || to < 0 || to >= questions.length) {
        socket.emit('error', 'Invalid to index');
        return;
      }
      if (!questions[from].question_id || !questions[to].question_id) {
        socket.emit('error', 'Invalid question data: missing question_id');
        return;
      }

      await questionCollection.updateOne(
        { question_id: questions[from].question_id },
        { $set: { flag: 'inactive' } }
      );
      await questionCollection.updateOne(
        { question_id: questions[to].question_id },
        { $set: { flag: 'active' } }
      );

      const updatedQuestions = await questionCollection.find().toArray();
      io.emit('questionsData', updatedQuestions);
    } catch (err) {
      console.error('Error updating question flags:', err, 'at', new Date().toISOString());
      socket.emit('error', 'Failed to update question');
    }
  });

  socket.on('submitResponse', async ({ questionId, optionName }) => {
    try {
      const questionCollection = db.collection('questions');
      const responseMasterCollection = db.collection('Response_Master');

      const question = await questionCollection.findOne({ question_id: questionId });
      if (!question) {
        socket.emit('error', 'Question not found');
        return;
      }
      if (!question.options.some(opt => opt.name === optionName)) {
        socket.emit('error', 'Invalid option');
        return;
      }

      // Use mapped socketId or current socket.id if not mapped
      const effectiveSocketId = socketMap.get(socket.id) || socket.id;
      const existingResponse = await responseMasterCollection.findOne({
        Socket_ID: effectiveSocketId,
        Question_ID: questionId,
      });
      const responseId = await generateResponseId(questionId, optionName);

      if (existingResponse) {
        const oldOptionName = existingResponse.Response_Desc;
        await questionCollection.updateOne(
          { question_id: questionId, 'options.name': oldOptionName },
          { $inc: { 'options.$.count': -1 } }
        );
        await responseMasterCollection.updateOne(
          { _id: existingResponse._id },
          {
            $set: {
              Response_ID: responseId,
              Response_Desc: optionName,
              createdAt: new Date(),
            },
          }
        );
      } else {
        await responseMasterCollection.insertOne({
          Question_ID: questionId,
          Socket_ID: effectiveSocketId,
          Response_ID: responseId,
          Response_Desc: optionName,
          createdAt: new Date(),
        });
      }

      await questionCollection.updateOne(
        { question_id: questionId, 'options.name': optionName },
        { $inc: { 'options.$.count': 1 } }
      );

      const updatedQuestions = await questionCollection.find().toArray();
      if (question.flag === 'active') {
        io.emit('questionsData', updatedQuestions);
      }
      socket.emit('responseSubmitted', { success: true, questionId, optionName });
    } catch (err) {
      console.error('Error submitting response:', err, 'at', new Date().toISOString());
      socket.emit('error', 'Failed to submit response');
      socket.emit('responseSubmitted', { success: false, error: 'Failed to submit response' });
    }
  });

  socket.on('submitForm', async ({ name, email, mobile }) => {
    try {
      const employeeCollection = db.collection('Employee_Master');
      const responseMasterCollection = db.collection('Response_Master');
      const existingEmployee = await employeeCollection.findOne({ email });
      if (existingEmployee) {
        // Map new socket.id to existing socketId
        socketMap.set(socket.id, existingEmployee.socketId);
        const userResponses = await responseMasterCollection
          .find({ Socket_ID: existingEmployee.socketId })
          .toArray()
          .then(responses =>
            responses.reduce((acc, res) => {
              acc[res.Question_ID] = res.Response_Desc;
              return acc;
            }, {})
          );
        socket.emit('formSubmitted', {
          success: true,
          isReturningUser: true,
          responses: userResponses,
        });
        console.log('Returning user with email:', email, 'new socketId:', socket.id, 'mapped to:', existingEmployee.socketId, 'responses:', userResponses, 'at', new Date().toISOString());
        return;
      }
      await employeeCollection.insertOne({
        name,
        email,
        mobile,
        socketId: socket.id,
        FLAG: 'Registered',
        createdAt: new Date(),
      });
      participantCount += 1;
      io.emit('participantCount', participantCount);
      socket.emit('formSubmitted', { success: true, isReturningUser: false });
    } catch (err) {
      console.error('Error submitting form:', err, 'at', new Date().toISOString());
      socket.emit('error', 'Failed to submit form');
      socket.emit('formSubmitted', { success: false, error: 'Failed to submit form' });
    }
  });

  socket.on('updateEmployeeFlag', async ({ socketId, newFlag }) => {
    try {
      const employeeCollection = db.collection('Employee_Master');
      const employee = await employeeCollection.findOne({ socketId });
      if (!employee) {
        socket.emit('error', 'Employee not found');
        return;
      }
      const oldFlag = employee.FLAG;
      await employeeCollection.updateOne(
        { socketId },
        { $set: { FLAG: newFlag, updatedAt: new Date() } }
      );
      if (oldFlag !== newFlag) {
        if (newFlag === 'Registered') {
          participantCount += 1;
        } else if (oldFlag === 'Registered') {
          participantCount -= 1;
        }
        io.emit('participantCount', participantCount);
      }
      socket.emit('employeeUpdated', { success: true });
    } catch (err) {
      console.error('Error updating employee flag:', err, 'at', new Date().toISOString());
      socket.emit('error', 'Failed to update employee');
    }
  });

  socket.on('deleteEmployee', async ({ socketId }) => {
    try {
      const employeeCollection = db.collection('Employee_Master');
      const employee = await employeeCollection.findOne({ socketId });
      if (!employee) {
        socket.emit('error', 'Employee not found');
        return;
      }
      if (employee.FLAG === 'Registered') {
        participantCount -= 1;
        io.emit('participantCount', participantCount);
      }
      await employeeCollection.deleteOne({ socketId });
      socket.emit('employeeDeleted', { success: true });
    } catch (err) {
      console.error('Error deleting employee:', err, 'at', new Date().toISOString());
      socket.emit('error', 'Failed to delete employee');
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id, 'at', new Date().toISOString());
    // Clean up socketMap
    socketMap.delete(socket.id);
  });
});

async function startServer() {
  try {
    await connectToMongo();
    server.listen(5036, () => {
      console.log('Server running on port 5036 at:', new Date().toISOString());
    });
  } catch (err) {
    console.error('Failed to start server:', err, 'at', new Date().toISOString());
    process.exit(1);
  }
}

startServer();