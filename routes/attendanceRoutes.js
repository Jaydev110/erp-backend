const express = require("express");
const router = express.Router();

const Attendance = require("../models/Attendance");

// MARK ATTENDANCE
router.post("/mark", async (req, res) => {
  try {
    console.log("REQUEST:", req.body);

    const attendance = await Attendance.create(req.body);

    console.log("SAVED:", attendance);

    res.json(attendance);
  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});

// GET ATTENDANCE BY ROLL NUMBER
router.get("/:rollNumber", async (req, res) => {
  try {
    const data = await Attendance.find({
      rollNumber: req.params.rollNumber
    });

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/summary/:rollNumber", async (req, res) => {
  try {
    const rollNumber = req.params.rollNumber;

    const total = await Attendance.countDocuments({
      rollNumber
    });

    const present = await Attendance.countDocuments({
      rollNumber,
      status: "Present"
    });

    const absent = await Attendance.countDocuments({
      rollNumber,
      status: "Absent"
    });

    const percentage =
      total === 0
        ? 0
        : ((present / total) * 100).toFixed(2);

    res.json({
      total,
      present,
      absent,
      percentage
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;