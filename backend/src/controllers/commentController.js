// Comment controller.
import asyncHandler from 'express-async-handler';
import Comment from '../models/Comment.js';
import Post from '../models/Post.js';

export const createComment = asyncHandler(async (req, res) => {
  const { text } = req.body;
  const post = await Post.findById(req.params.postId);
  
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }
  
  const comment = await Comment.create({
    post: req.params.postId,
    user: req.user._id,
    text,
  });
  
  const populatedComment = await Comment.findById(comment._id).populate('user', 'name username avatar');
  res.status(201).json(populatedComment);
});

export const getComments = asyncHandler(async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId })
    .populate('user', 'name username avatar')
    .sort('-createdAt');
  res.json(comments);
});

export const deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.commentId);
  
  if (!comment) {
    res.status(404);
    throw new Error('Comment not found');
  }
  
  if (comment.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }
  
  await comment.deleteOne();
  res.json({ message: 'Comment removed' });
});
