import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { booksAPI } from '../api/api';
import ProtectedRoute from '../components/ProtectedRoute';

const AdminDashboard = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBooks();
  }, []);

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

  const handleDelete = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await booksAPI.deleteBook(bookId);
        fetchBooks(); // Refresh the list
      } catch (error) {
        alert('Failed to delete book');
      }
    }
  };

  if (loading) {
    return (
      <ProtectedRoute adminOnly>
        <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
          Loading...
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute adminOnly>
      <div className="container">
        <h1>Admin Dashboard</h1>

        <div style={{ marginBottom: '30px' }}>
          <Link to="/admin/books/create" className="btn btn-primary">
            Add New Book
          </Link>
        </div>

        {error && (
          <div style={{ color: 'red', marginBottom: '20px' }}>{error}</div>
        )}

        <h2>All Books ({books.length})</h2>
        {books.length === 0 ? (
          <p>No books found.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa' }}>
                  <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Title</th>
                  <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Author</th>
                  <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Created By</th>
                  <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Created</th>
                  <th style={{ padding: '10px', textAlign: 'center', border: '1px solid #ddd' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map(book => (
                  <tr key={book._id}>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{book.title}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{book.author}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{book.createdBy?.name || 'Unknown'}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                      {new Date(book.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                      <Link to={`/books/${book._id}`} className="btn btn-secondary" style={{ marginRight: '5px' }}>
                        View
                      </Link>
                      <Link to={`/admin/books/edit/${book._id}`} className="btn btn-secondary" style={{ marginRight: '5px' }}>
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(book._id)}
                        className="btn btn-danger"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
};

export default AdminDashboard;
