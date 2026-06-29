const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema({
  className: String,
  day: String,
  subject: String,
  time: String,
  staffName: String
});

module.exports = mongoose.model("Timetable", timetableSchema);