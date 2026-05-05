const User = require("../models/User");
const bcrypt = require("bcryptjs");

// SIGNUP
exports.signup = async (req, res) => {
  const { username, password } = req.body;

  const hash = await bcrypt.hash(password, 10);
  const otp = Math.floor(1000 + Math.random() * 9000).toString();

  const user = await User.create({
    username,
    password: hash,
    otp
  });

  req.session.userId = user._id;

  res.render("verify", { otp }); // OTP DB + show
};

// VERIFY OTP
exports.verifyOtp = async (req, res) => {
  const { otp } = req.body;

  const user = await User.findById(req.session.userId);

  if (!user) return res.send("User not found");

  if (user.otp !== otp) return res.send("Invalid OTP");

  user.isVerified = true;
  user.otp = null;
  await user.save();

  res.redirect("/dashboard");
};

// LOGIN
exports.login = async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (!user) return res.send("User not found");

  const match = await bcrypt.compare(password, user.password);

  if (!match) return res.send("Wrong password");

  if (!user.isVerified) return res.send("Verify OTP first");

  req.session.userId = user._id;

  res.redirect("/dashboard");
};

// DASHBOARD
exports.dashboard = async (req, res) => {
  if (!req.session.userId) return res.redirect("/");

  const user = await User.findById(req.session.userId);

  res.render("dashboard", { user });
};