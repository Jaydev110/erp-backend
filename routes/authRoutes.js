const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
const Staff = require("../models/Staff");

// LOGIN
router.post("/login", async (req, res) => {
  try {

    const { role, userId, password } = req.body;

    if (role === "student") {

      const student = await Student.findOne({
        rollNumber: userId,
        password: password
      });

      if (!student) {
        return res.status(401).json({
          message: "Invalid Roll Number or Password"
        });
      }

      return res.json({
        role: "student",
        name: student.name,
        rollNumber: student.rollNumber,
        email: student.email
      });
    }

    if (role === "staff") {

      const staff = await Staff.findOne({
        staffId: userId,
        password: password
      });

      if (!staff) {
        return res.status(401).json({
          message: "Invalid Staff ID or Password"
        });
      }

      return res.json({
        role: "staff",
        name: staff.name,
        staffId: staff.staffId,
        email: staff.email
      });
    }

    res.status(400).json({
      message: "Invalid Role"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// FORGOT PASSWORD
router.post("/forgot-password", async (req, res) => {
  try {

    const { role, userId, newPassword } = req.body;

    if (role === "student") {

      const student = await Student.findOne({
        rollNumber: userId
      });

      if (!student) {
        return res.status(404).json({
          message: "Student Not Found"
        });
      }

      student.password = newPassword;

      await student.save();

      return res.json({
        message: "Password Updated Successfully"
      });
    }

    if (role === "staff") {

      const staff = await Staff.findOne({
        staffId: userId
      });

      if (!staff) {
        return res.status(404).json({
          message: "Staff Not Found"
        });
      }

      staff.password = newPassword;

      await staff.save();

      return res.json({
        message: "Password Updated Successfully"
      });
    }

    res.status(400).json({
      message: "Invalid Role"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;