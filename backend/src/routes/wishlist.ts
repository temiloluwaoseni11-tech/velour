import express from 'express';
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist
} from '../controllers/wishlistController';
import auth from '../middleware/auth';

const router = express.Router();

// All routes require authentication
router.use(auth);

// @route   GET /api/wishlist
// @desc    Get user's wishlist
// @access  Private
router.get('/', getWishlist);

// @route   POST /api/wishlist
// @desc    Add product to wishlist
// @access  Private
router.post('/', addToWishlist);

// @route   DELETE /api/wishlist/:productId
// @desc    Remove product from wishlist
// @access  Private
router.delete('/:productId', removeFromWishlist);

// @route   DELETE /api/wishlist
// @desc    Clear entire wishlist
// @access  Private
router.delete('/', clearWishlist);

export default router;