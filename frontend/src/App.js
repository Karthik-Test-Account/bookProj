import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import BooksList from './pages/BooksList';
import BookDetails from './pages/BookDetails';
import MyLibrary from './pages/MyLibrary';
import AdminDashboard from './pages/AdminDashboard';
import BookForm from './pages/BookForm';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1, padding: '20px 0' }}>
            <Routes>
              {/* Public routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected routes */}
              <Route path="/books" element={<BooksList />} />
              <Route path="/books/:id" element={<BookDetails />} />
              <Route path="/my-library" element={<MyLibrary />} />

              {/* Admin routes */}
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/books/create" element={<BookForm />} />
              <Route path="/admin/books/edit/:id" element={<BookForm />} />

              {/* Redirect root to books */}
              <Route path="/" element={<Navigate to="/books" replace />} />

              {/* Catch all - redirect to books */}
              <Route path="*" element={<Navigate to="/books" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
