import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { booksAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [addingToLibrary, setAddingToLibrary] = useState(false);
  const [removingFromLibrary, setRemovingFromLibrary] = useState(false);
  const [isInLibrary, setIsInLibrary] = useState(false);

  const { isAuthenticated, isAdmin } = useAuth();

  useEffect(() => {
    fetchBook();
    if (isAuthenticated()) {
      checkIfInLibrary();
    }
  }, [id, isAuthenticated]);

  const fetchBook = async () => {
    try {
      const response = await booksAPI.getBookById(id);
      setBook(response.data);
    } catch (error) {
      setError('Failed to load book details');
    } finally {
      setLoading(false);
    }
  };

  const checkIfInLibrary = async () => {
    try {
      const response = await booksAPI.getUserLibrary();
      const userLibrary = response.data;
      setIsInLibrary(userLibrary.some(book => book._id === id));
    } catch (error) {
      // Silently fail - library check is optional
    }
  };

  const handleAddToLibrary = async () => {
    if (!isAuthenticated()) return;

    setAddingToLibrary(true);
    try {
      await booksAPI.addToLibrary(id);
      setIsInLibrary(true);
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
      await booksAPI.removeFromLibrary(id);
      setIsInLibrary(false);
      alert('Book removed from your library!');
    } catch (error) {
      alert('Failed to remove book from library');
    } finally {
      setRemovingFromLibrary(false);
    }
  };

  const handleDelete = async () => {
    if (!isAdmin()) return;

    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await booksAPI.deleteBook(id);
        alert('Book deleted successfully');
        window.location.href = '/books';
      } catch (error) {
        alert('Failed to delete book');
      }
    }
  };

  if (loading) {
    return <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
      Loading book details...
    </div>;
  }

  if (error || !book) {
    return <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
      <div style={{ color: 'red' }}>{error || 'Book not found'}</div>
    </div>;
  }

  return (
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Link to="/books" className="btn btn-secondary" style={{ marginBottom: '20px' }}>
          ← Back to Books
        </Link>

        <div className="card">
          {book.coverImage && (
            <img
              src={book.coverImage}
              alt={book.title}
              style={{
                width: '100%',
                maxWidth: '300px',
                height: 'auto',
                marginBottom: '20px',
                display: 'block',
                marginLeft: 'auto',
                marginRight: 'auto'
              }}
            />
          )}

          <h1>{book.title}</h1>
          <h3>by {book.author}</h3>

          <div style={{ margin: '20px 0' }}>
            <h4>Description:</h4>
            <p>{book.description}</p>
          </div>

          <div style={{ margin: '20px 0' }}>
            <p><strong>Created by:</strong> {book.createdBy?.name || 'Unknown'}</p>
            <p><strong>Created:</strong> {new Date(book.createdAt).toLocaleDateString()}</p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {isAuthenticated() && (
              isInLibrary ? (
                <button
                  onClick={handleRemoveFromLibrary}
                  disabled={removingFromLibrary}
                  className="btn btn-danger"
                >
                  {removingFromLibrary ? 'Removing...' : 'Remove from Library'}
                </button>
              ) : (
                <button
                  onClick={handleAddToLibrary}
                  disabled={addingToLibrary}
                  className="btn btn-primary"
                >
                  {addingToLibrary ? 'Adding...' : 'Add to My Library'}
                </button>
              )
            )}

            {isAdmin() && (
              <>
                <Link to={`/admin/books/edit/${book._id}`} className="btn btn-secondary">
                  Edit Book
                </Link>
                <button onClick={handleDelete} className="btn btn-danger">
                  Delete Book
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
