const express = require('express');
const router = express.Router();
const { getUser, updateUser } = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/', getUser);
router.put('/', updateUser);

module.exports = router;
