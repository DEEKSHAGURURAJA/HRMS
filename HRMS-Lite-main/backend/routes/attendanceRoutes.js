const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");

router.post("/", async (req, res) => {
  try {
    const { employeeId, date, status } = req.body;
    if (!employeeId || !date || !status) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    const existing = await Attendance.findOne({ employeeId, date });
    if (existing) {
      return res.status(400).json({ message: "Attendance already marked for this date" });
    }
    const attendance = new Attendance({ employeeId, date, status });
    await attendance.save();
    res.status(201).json({ message: "Attendance marked successfully", attendance });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:employeeId", async (req, res) => {
  try {
    const records = await Attendance.find({
      employeeId: req.params.employeeId,
    }).sort({ date: -1 });
    res.status(200).json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;