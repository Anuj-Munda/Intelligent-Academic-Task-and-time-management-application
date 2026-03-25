const Reward = require('../models/Reward');

exports.getRewards = async (req, res) => {
  try {
    const rewards = await Reward.findOne({ where: { user_id: req.user.id } });
    if (!rewards) {
      return res.status(404).json({ message: 'Rewards not found' });
    }
    res.json(rewards);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
