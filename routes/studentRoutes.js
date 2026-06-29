const express = require("express");
const router = express.Router();

const Student = require("../models/Student");

// GET ALL STUDENTS
router.get("/", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// GET STUDENT PROFILE
router.get("/profile/:rollNumber", async (req, res) => {
  try {

    const student = await Student.findOne({
      rollNumber: req.params.rollNumber
    });

    if (!student) {
      return res.status(404).json({
        message: "Student Not Found"
      });
    }

    res.json(student);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// UPDATE STUDENT PROFILE
router.put("/profile/:rollNumber", async (req, res) => {
  try {

    const student =
      await Student.findOneAndUpdate(
        {
          rollNumber:
            req.params.rollNumber
        },
        req.body,
        {
          new: true
        }
      );

    res.json(student);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// GET SINGLE STUDENT
router.get("/:id", async (req, res) => {
  try {

    const student =
      await Student.findById(
        req.params.id
      );

    res.json(student);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// ADD STUDENT
router.post("/", async (req, res) => {
  try {

    const student =
      await Student.create(
        req.body
      );

    res.json(student);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// UPDATE STUDENT
router.put("/:id", async (req, res) => {
  try {

    const student =
      await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true
        }
      );

    res.json(student);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// DELETE STUDENT
router.delete("/:id", async (req, res) => {
  try {

    await Student.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Student Deleted"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;