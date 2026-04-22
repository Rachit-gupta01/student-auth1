const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Student = require("../models/Student");
const auth = require("../middleware/auth");

// Register
router.post("/register", async (req, res) => {
  const { name, email, password, course } = req.body;

  const exist = await Student.findOne({ email });
  if (exist) return res.status(400).json({ msg: "Email exists" });

  const hash = await bcrypt.hash(password, 10);
  const user = new Student({ name, email, password: hash, course });

  await user.save();
  res.json({ msg: "Registered" });
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await Student.findOne({ email });
  if (!user) return res.status(400).json({ msg: "Invalid" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ msg: "Invalid" });

  const token = jwt.sign({ id: user._id }, "secretkey");
  res.json({ token });
});

// Update Password
router.put("/update-password", auth, async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  const user = await Student.findById(req.user.id);
  const match = await bcrypt.compare(oldPassword, user.password);

  if (!match) return res.status(400).json({ msg: "Wrong password" });

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  res.json({ msg: "Password updated" });
});

// Update Course
router.put("/update-course", auth, async (req, res) => {
  const { course } = req.body;

  await Student.findByIdAndUpdate(req.user.id, { course });
  res.json({ msg: "Course updated" });
});

module.exports = router;