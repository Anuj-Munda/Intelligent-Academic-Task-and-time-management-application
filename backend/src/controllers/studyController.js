const StudySession = require('../models/StudySession');

exports.getStudySessions = async (req, res) => {
  try {
    const sessions = await StudySession.findAll({ where: { user_id: req.user.id } });
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createStudySession = async (req, res) => {
  const { subject, duration, date } = req.body;
  try {
    const session = await StudySession.create({
      user_id: req.user.id,
      subject,
      duration,
      date,
    });
    res.status(201).json(session);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
