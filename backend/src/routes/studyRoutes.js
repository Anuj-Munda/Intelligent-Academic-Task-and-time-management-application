const express = require('express');
const router = express.Router();
const { getStudySessions, createStudySession } = require('../controllers/studyController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/', getStudySessions);
router.post('/', createStudySession);

module.exports = router;
