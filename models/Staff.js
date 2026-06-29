const mongoose = require("mongoose");

const staffSchema = new mongoose.Schema({
  staffId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  email: String,
  department: String,
  password: String
});

module.exports = mongoose.model("Staff", staffSchema);