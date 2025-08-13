const bcrypt = require('bcrypt');
const userModel = require('../models/userModel');
const { generateToken } = require('../utils/jwt');

exports.register = async (req, res) => {
  const { email, password, full_name, gender, mobile_no, signup_type } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const user = await userModel.createUser({
      email,
      password: hashedPassword,
      full_name,
      gender,
      mobile_no,
      signup_type: signup_type || 'e'
    });
    res.json({
      success: true,
      message: 'User registered successfully. Please verify mobile OTP.',
      data: { user_id: user.id }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findByEmail(email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: 'Invalid credentials' });

  const token = generateToken({ id: user.id, email: user.email });
  res.json({ success: true, token, user: { id: user.id, email: user.email, full_name: user.full_name } });
};