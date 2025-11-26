import React, { useState, useEffect } from 'react';
import { booksAPI } from '../api/api';
import BookCard from '../components/BookCard';
import ProtectedRoute from '../components/ProtectedRoute';

const MyLibrary = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserLibrary();
  }, []);

  const fetchUserLibrary = async () => {
    try {
      const response = await booksAPI.getUserLibrary();
      setBooks(response.data);
    } catch (error) {
      setError('Failed to load your library');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
          Loading your library...
        </div>
      </ProtectedRoute>
    );
  }

  if (error) {
    return (
      <ProtectedRoute>
        <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
          <div style={{ color: 'red' }}>{error}</div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="container">
        <h1>My Library</h1>
        {books.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <p>Your library is empty.</p>
            <p><a href="/books" className="btn btn-primary">Browse Books</a></p>
          </div>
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
                showAddToLibrary={false}
                isInLibrary={true}
                onBookUpdated={fetchUserLibrary}
              />
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
};

export default MyLibrary;
