// User routes.
import express from 'express';
import {
  getUsers,
  getUserById,
  getUserByUsername,
  updateProfile,
  followUser,
  getSuggestions,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getUsers);
router.get('/suggestions', protect, getSuggestions);
router.get('/username/:username', protect, getUserByUsername);
router.get('/:id', protect, getUserById);
router.put('/profile', protect, updateProfile);
router.put('/follow/:id', protect, followUser);

export default router;
