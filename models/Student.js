const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  rollNumber: {
    type: String,
    required: true,
    unique: true
  },

  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  phone: String,

  course: String,

  semester: String,

  password: {
    type: String,
    required: true
  },

  photo: {
    type: String,
    default: ""
  }
});

module.exports = mongoose.model(
  "Student",
  studentSchema
);