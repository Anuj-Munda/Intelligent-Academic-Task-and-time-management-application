const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.getUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] },
    });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateUser = async (req, res) => {
  const { full_name, email, university, student_id, password } = req.body;
  try {
    const user = await User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (full_name) user.full_name = full_name;
    if (email) user.email = email;
    if (university) user.university = university;
    if (student_id) user.student_id = student_id;

    if (password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    await user.save();

    res.json({
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      university: user.university,
      student_id: user.student_id,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
