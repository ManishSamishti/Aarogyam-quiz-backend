// server/models/Response.js
const mongoose = require('mongoose');

const responseSchema = new mongoose.Schema({
  question_id: String,
  option_name: String,
  user_id: String, // Email from userDetails in QuestionScreen
  timestamp: { type: Date, default: Date.now },
});

const Response = mongoose.model('Response', responseSchema, 'responses');

module.exports = Response;