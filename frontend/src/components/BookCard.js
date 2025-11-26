import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { booksAPI } from '../api/api';

const BookCard = ({ book, onBookUpdated, showAddToLibrary = true, isInLibrary = false }) => {
  const { isAuthenticated, isAdmin } = useAuth();
  const [addingToLibrary, setAddingToLibrary] = useState(false);
  const [removingFromLibrary, setRemovingFromLibrary] = useState(false);

  const handleAddToLibrary = async () => {
    if (!isAuthenticated()) return;

    setAddingToLibrary(true);
    try {
      await booksAPI.addToLibrary(book._id);
      if (onBookUpdated) onBookUpdated();
      alert('Book added to your library!');
    } catch (error) {
      alert('Failed to add book to library');
    } finally {
      setAddingToLibrary(false);
    }
  };

  const handleRemoveFromLibrary = async () => {
    if (!isAuthenticated()) return;

    if (!window.confirm('Are you sure you want to remove this book from your library?')) {
      return;
    }

    setRemovingFromLibrary(true);
    try {
      await booksAPI.removeFromLibrary(book._id);
      if (onBookUpdated) onBookUpdated();
      alert('Book removed from your library!');
    } catch (error) {
      alert('Failed to remove book from library');
    } finally {
      setRemovingFromLibrary(false);
    }
  };

  return (
    <div className="card">
      {book.coverImage && (
        <img
          src={book.coverImage}
          alt={book.title}
          style={{ width: '100%', height: '200px', objectFit: 'cover', marginBottom: '10px' }}
        />
      )}
      <h3>{book.title}</h3>
      <p><strong>Author:</strong> {book.author}</p>
      <p>{book.description.length > 100
        ? `${book.description.substring(0, 100)}...`
        : book.description
      }</p>
      <p><small>Created by: {book.createdBy?.name || 'Unknown'}</small></p>

      <div style={{ marginTop: '10px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <Link to={`/books/${book._id}`} className="btn btn-primary">
          View Details
        </Link>

        {isAuthenticated() && showAddToLibrary && !isInLibrary && (
          <button
            onClick={handleAddToLibrary}
            disabled={addingToLibrary}
            className="btn btn-secondary"
          >
            {addingToLibrary ? 'Adding...' : 'Add to Library'}
          </button>
        )}

        {isInLibrary && (
          <>
            <span style={{ color: 'green', fontWeight: 'bold' }}>✓ In Library</span>
            <button
              onClick={handleRemoveFromLibrary}
              disabled={removingFromLibrary}
              className="btn btn-danger"
              style={{ marginLeft: '10px' }}
            >
              {removingFromLibrary ? 'Removing...' : 'Remove'}
            </button>
          </>
        )}

        {isAdmin() && (
          <>
            <Link to={`/admin/books/edit/${book._id}`} className="btn btn-secondary">
              Edit
            </Link>
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to delete this book?')) {
                  // Handle delete - this would be passed as prop or handled in parent
                }
              }}
              className="btn btn-danger"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default BookCard;
