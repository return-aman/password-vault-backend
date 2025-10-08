const Users = require('../Models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../Models/userModel');
require('dotenv').config()
const handleUserSignUp = async (req, res) => {
  const { email, password } = req.body;
  const existingUser = await User.findOne({ email });
  if (existingUser) return res.status(400).json({ msg: 'User already exists' });
  const hashedPassword =await bcrypt.hash(password, 10);
  const newUser = new Users({
    email,
    password:hashedPassword,
  });
  await newUser.save();
  res.status(201).json({ success: true, message: 'User created successfully' });
};
const handleUserLogin = async (req, res) => {
  const { email, password } = req.body;
  const user = await Users.findOne({ email });
  if (!user)
    return res.status(400).json({ msg: 'Invalid username or password' });
  const isMatch =await bcrypt.compare(password, user.password);
  if (!isMatch)
    return res.status(400).json({ msg: 'Invalid username or password' });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
  res.cookie("token",token);
  res.json({msg:"User logged in","token":token})
};
const handleGetAllUSers = async (req, res) => {
  const users = await User.find({});
  res
    .status(200)
    .json({ success: true, message: 'All users displayed', users });
};

module.exports = { handleUserSignUp, handleGetAllUSers, handleUserLogin };
