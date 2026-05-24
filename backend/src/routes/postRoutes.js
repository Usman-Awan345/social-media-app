// Post routes.
import express from 'express';
import {
  createPost,
  getPosts,
  getPostById,
  deletePost,
  likePost,
  getUserPosts,
} from '../controllers/postController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createPost);
router.get('/', protect, getPosts);
router.get('/user/:userId', protect, getUserPosts);
router.put('/like/:id', protect, likePost);
router.get('/:id', protect, getPostById);
router.delete('/:id', protect, deletePost);

export default router;
