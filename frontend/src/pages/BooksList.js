import React, { useState, useEffect } from 'react';
import { booksAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import BookCard from '../components/BookCard';

const BooksList = () => {
  const [books, setBooks] = useState([]);
  const [userLibrary, setUserLibrary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchBooks();
    if (isAuthenticated()) {
      fetchUserLibrary();
    }
  }, [isAuthenticated]);

  const fetchBooks = async () => {
    try {
      const response = await booksAPI.getAllBooks();
      setBooks(response.data);
    } catch (error) {
      setError('Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  const fetchUserLibrary = async () => {
    try {
      const response = await booksAPI.getUserLibrary();
      setUserLibrary(response.data);
    } catch (error) {
      // Silently fail - user library is optional
    }
  };

  const handleBookUpdated = () => {
    fetchBooks();
    if (isAuthenticated()) {
      fetchUserLibrary();
    }
  };

  // Check if a book is in user's library
  const isBookInLibrary = (bookId) => {
    return userLibrary.some(book => book._id === bookId);
  };

  if (loading) {
    return <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
      Loading books...
    </div>;
  }

  if (error) {
    return <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
      <div style={{ color: 'red' }}>{error}</div>
    </div>;
  }

  return (
    <div className="container">
      <h1>All Books</h1>
      {books.length === 0 ? (
        <p>No books available.</p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '20px'
        }}>
          {books.map(book => (
            <BookCard
              key={book._id}
              book={book}
              onBookUpdated={handleBookUpdated}
              isInLibrary={isBookInLibrary(book._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default BooksList;
