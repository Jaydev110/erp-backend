const express = require("express");
const router = express.Router();

const Timetable = require("../models/Timetable");

// Add timetable
router.post("/add", async (req, res) => {
  try {
    const timetable = await Timetable.create(req.body);
    res.json(timetable);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all timetable
router.get("/", async (req, res) => {
  try {
    const data = await Timetable.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;