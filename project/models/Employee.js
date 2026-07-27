const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: String,
  EMPID: Number,
  age: Number,
  joining: Date
});

module.exports = mongoose.model('Employee', employeeSchema);
