const express = require('express');
const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  addToLibrary,
  removeFromLibrary,
  getUserLibrary
} = require('../controllers/bookController');
const authMiddleware = require('../middleware/auth');
const roleMiddleware = require('../middleware/role');

const router = express.Router();

// Public routes
router.get('/', getAllBooks);
router.get('/:id', getBookById);

// Admin only routes
router.post('/', authMiddleware, roleMiddleware(['admin']), createBook);
router.put('/:id', authMiddleware, roleMiddleware(['admin']), updateBook);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), deleteBook);

// User library routes (authenticated users only)
router.post('/:bookId/library', authMiddleware, addToLibrary);
router.delete('/:bookId/library', authMiddleware, removeFromLibrary);
router.get('/library/my', authMiddleware, getUserLibrary);

module.exports = router;
