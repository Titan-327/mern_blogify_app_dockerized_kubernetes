// backend/routes/userRoutes.js
const express = require('express');
const { registerUser, authUser } = require('../controllers/userController');
const upload = require('../middleware/uploadMiddleware');
const { protect } = require('../middleware/authMiddleware');
const { updateUserProfile } = require('../controllers/userController');
const router = express.Router();

router.post('/', registerUser);
router.post('/login', authUser);
router.put('/profile', protect, upload.single('image'), updateUserProfile);
module.exports = router;