const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password)
      return res.status(400).json({ success: false, message: "All fields required" });

    const exists = await User.findOne({ username });
    if (exists)
      return res.status(400).json({ success: false, message: "Username already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const user = new User({ username, passwordHash: hashed });
    await user.save();

    res.status(201).json({ success: true, message: "Registered successfully" });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user)
      return res.status(400).json({ success: false, message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match)
      return res.status(400).json({ success: false, message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.json({ success: true, token });
  } catch (err) {
    next(err);
  }
};
exports.register = async (req, res) => {
    res.send("Register working");
};

exports.login = async (req, res) => {
    res.send("Login working");
};

