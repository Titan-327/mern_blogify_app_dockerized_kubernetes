// backend/controllers/userController.js
const User = require('../models/userModel');
const generateToken = require('../utils/generateToken');
const cloudinary = require('../config/cloudinary');
// @desc    Register a new user
// @route   POST /api/users
const registerUser = async (req, res) => {
  const { name, email, password, profilePic } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const user = await User.create({
    name,
    email,
    password,
    profilePic, // We will handle the actual Cloudinary upload in a later step
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      profilePic: user.profilePic,
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({ message: 'Invalid user data' });
  }
};

// @desc    Auth user & get token
// @route   POST /api/users/login
const authUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      profilePic: user.profilePic,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

// backend/controllers/userController.js

const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.name = req.body.name || user.name;

    if (req.file) {
      // 1. Delete old image if it exists
      if (user.profilePic?.public_id) {
        try {
          await cloudinary.uploader.destroy(user.profilePic.public_id);
        } catch (err) {
          console.error("Cloudinary Delete Error:", err);
          // We continue anyway so the new upload isn't blocked
        }
      }

      // 2. Upload to Cloudinary using a buffer stream
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: 'profile_pics' },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        uploadStream.end(req.file.buffer);
      });

      user.profilePic = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      profilePic: updatedUser.profilePic,
      token: generateToken(updatedUser._id),
    });

  } catch (error) {
    console.error("Profile Update Error:", error); // Check your terminal for this!
    res.status(500).json({ message: error.message || 'Server Error during profile update' });
  }
};
module.exports = { registerUser, authUser, updateUserProfile };