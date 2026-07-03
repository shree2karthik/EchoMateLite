const express = require('express');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// GET profile by username
router.get('/:username', async (req, res) => {
  try {
    const user = await User.findOne({ 
      username: req.params.username 
    }).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// UPDATE profile (protected)
router.put('/update', authMiddleware, async (req, res) => {
  try {
    const { displayName, bio } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { displayName, bio },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;