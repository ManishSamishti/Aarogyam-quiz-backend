// server/models/Question.js
const mongoose = require('mongoose');

const optionSchema = new mongoose.Schema({
  option_id: { type: String, unique: true },
  name: String,
  count: { type: Number, default: 0 },
  color: String,
});

const questionSchema = new mongoose.Schema({
  question_id: { type: String, unique: true },
  question_desc: String,
  options: [optionSchema],
  flag: { type: String, enum: ['active', 'inactive'], default: 'inactive' },
image_path: String
});

const Question = mongoose.model('Question', questionSchema, 'questions');

module.exports = Question;