const Book = require('../models/Book');
const User = require('../models/User');

// Get all books
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().populate('createdBy', 'name email');
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single book
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('createdBy', 'name email');
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create book (Admin only)
const createBook = async (req, res) => {
  try {
    const { title, author, description, coverImage } = req.body;

    const book = new Book({
      title,
      author,
      description,
      coverImage,
      createdBy: req.user.userId
    });

    await book.save();
    await book.populate('createdBy', 'name email');

    res.status(201).json({
      message: 'Book created successfully',
      book
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update book (Admin only)
const updateBook = async (req, res) => {
  try {
    const { title, author, description, coverImage } = req.body;

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, description, coverImage },
      { new: true, runValidators: true }
    ).populate('createdBy', 'name email');

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json({
      message: 'Book updated successfully',
      book
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete book (Admin only)
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Add book to user's library
const addToLibrary = async (req, res) => {
  try {
    const bookId = req.params.bookId;
    const userId = req.user.userId;

    // Check if book exists
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Check if book is already in library
    const user = await User.findById(userId);
    if (user.library.includes(bookId)) {
      return res.status(400).json({ message: 'Book already in library' });
    }

    // Add book to library
    user.library.push(bookId);
    await user.save();

    res.json({ message: 'Book added to library successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Remove book from user's library
const removeFromLibrary = async (req, res) => {
  try {
    const bookId = req.params.bookId;
    const userId = req.user.userId;

    // Check if book exists
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    // Check if book is in library
    const user = await User.findById(userId);
    if (!user.library.includes(bookId)) {
      return res.status(400).json({ message: 'Book not in library' });
    }

    // Remove book from library
    user.library = user.library.filter(id => id.toString() !== bookId);
    await user.save();

    res.json({ message: 'Book removed from library successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get user's library
const getUserLibrary = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).populate('library');
    res.json(user.library);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  addToLibrary,
  removeFromLibrary,
  getUserLibrary
};
