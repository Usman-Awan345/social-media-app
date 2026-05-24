// Post controller.
import asyncHandler from 'express-async-handler';
import Post from '../models/Post.js';
import User from '../models/User.js';

export const createPost = asyncHandler(async (req, res) => {
  const content = req.body.content?.trim() || '';
  const image = req.body.image || '';

  if (!content && !image) {
    res.status(400);
    throw new Error('Please add some content or an image');
  }

  const post = await Post.create({
    user: req.user._id,
    content,
    image,
  });
  
  const populatedPost = await Post.findById(post._id).populate('user', 'name username avatar');
  res.status(201).json(populatedPost);
});

export const getPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find()
    .populate('user', 'name username avatar')
    .populate('likes', 'name username')
    .sort('-createdAt')
    .limit(50)
    .lean();
  res.json(posts);
});

export const getPostById = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id)
    .populate('user', 'name username avatar')
    .populate('likes', 'name username');
  
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }
  res.json(post);
});

export const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }
  
  if (post.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }
  
  await post.deleteOne();
  res.json({ message: 'Post removed' });
});

export const likePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }
  
  const isLiked = post.likes.includes(req.user._id);
  
  if (isLiked) {
    await post.updateOne({ $pull: { likes: req.user._id } });
    res.json({ message: 'Post unliked' });
  } else {
    await post.updateOne({ $push: { likes: req.user._id } });
    res.json({ message: 'Post liked' });
  }
});

export const getUserPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find({ user: req.params.userId })
    .populate('user', 'name username avatar')
    .populate('likes', 'name username')
    .sort('-createdAt')
    .limit(50)
    .lean();
  res.json(posts);
});
