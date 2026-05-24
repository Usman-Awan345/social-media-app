// User controller.
import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import cloudinary from '../config/cloudinary.js';

export const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({ _id: { $ne: req.user._id } })
    .select('name username avatar bio followers following createdAt')
    .limit(25)
    .lean()
    .maxTimeMS(10000);

  res.json(users);
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id)
    .select('-password')
    .populate('followers', 'name username avatar')
    .populate('following', 'name username avatar');
  
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  res.json(user);
});

export const getUserByUsername = asyncHandler(async (req, res) => {
  const username = decodeURIComponent(req.params.username).trim();
  const user = await User.findOne({ username })
    .select('-password')
    .populate('followers', 'name username avatar')
    .populate('following', 'name username avatar');

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  res.json(user);
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  
  if (user) {
    user.name = req.body.name || user.name;
    user.username = req.body.username || user.username;
    user.bio = req.body.bio || user.bio;
    
    if (req.body.avatar) {
      user.avatar = req.body.avatar;
    }
    
    if (req.body.coverImage) {
      user.coverImage = req.body.coverImage;
    }
    
    try {
      const updatedUser = await user.save();
      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        username: updatedUser.username,
        email: updatedUser.email,
        avatar: updatedUser.avatar,
        coverImage: updatedUser.coverImage,
        bio: updatedUser.bio,
        followers: updatedUser.followers,
        following: updatedUser.following,
      });
    } catch (error) {
      if (error.code === 11000) {
        res.status(400);
        throw new Error('Username already exists');
      }

      throw error;
    }
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

export const followUser = asyncHandler(async (req, res) => {
  const userToFollow = await User.findById(req.params.id);
  const currentUser = await User.findById(req.user._id);
  
  if (!userToFollow) {
    res.status(404);
    throw new Error('User not found');
  }
  
  if (userToFollow._id.toString() === currentUser._id.toString()) {
    res.status(400);
    throw new Error('You cannot follow yourself');
  }
  
  const isFollowing = currentUser.following.includes(userToFollow._id);
  
  if (isFollowing) {
    // Unfollow
    await currentUser.updateOne({ $pull: { following: userToFollow._id } });
    await userToFollow.updateOne({ $pull: { followers: currentUser._id } });
    res.json({ message: 'Unfollowed successfully' });
  } else {
    // Follow
    await currentUser.updateOne({ $push: { following: userToFollow._id } });
    await userToFollow.updateOne({ $push: { followers: currentUser._id } });
    res.json({ message: 'Followed successfully' });
  }
});

export const getSuggestions = asyncHandler(async (req, res) => {
  res.json([]);
});
