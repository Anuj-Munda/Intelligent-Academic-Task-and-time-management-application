const express = require('express');
const router = express.Router();
const { getRewards } = require('../controllers/rewardController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/', getRewards);

module.exports = router;
