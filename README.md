# E-book Library Application

A full-stack MERN application for managing an e-book library with user authentication and role-based authorization.

## Features

### User Roles
- **User**: View books, add to personal library, view own library
- **Admin**: Full CRUD operations on books, manage all content

### Authentication & Authorization
- JWT-based authentication
- Role-based access control
- Password hashing with bcrypt
- Secure API endpoints

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcrypt for password hashing
- CORS support

### Frontend
- React
- React Router
- Axios for API calls
- Context API for state management

## Project Structure

```
/backend
  /controllers     # Business logic
  /middleware      # Auth and role middleware
  /models         # MongoDB schemas
  /routes         # API routes
  server.js       # Express server setup

/frontend
  /src
    /api          # API service functions
    /components   # Reusable components
    /context      # React context providers
    /pages        # Page components
  App.js          # Main app component
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   ```bash
   cp env-example.txt .env
   ```
   Edit the `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ebook-library
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

4. **Start MongoDB:**
   Make sure MongoDB is running on your system.

5. **Start the backend server:**
   ```bash
   npm run dev  # For development with nodemon
   # or
   npm start    # For production
   ```

   The backend will be running on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration (optional):**
   ```bash
   cp env-example.txt .env
   ```
   The default configuration should work for local development.

4. **Start the development server:**
   ```bash
   npm start
   ```

   The frontend will be running on `http://localhost:3000`

## Pre-seed Admin User

### Option 1: Using the seed script (Recommended)

After setting up the backend and starting MongoDB:

```bash
cd backend
npm run seed-admin
```

This will create an admin user with the following credentials:
- Email: `admin@example.com`
- Password: `password`

### Option 2: Manual creation via MongoDB shell

1. Connect to MongoDB:
   ```bash
   mongo
   ```

2. Switch to the ebook-library database:
   ```bash
   use ebook-library
   ```

3. Create an admin user:
   ```javascript
   db.users.insertOne({
     name: "Admin User",
     email: "admin@example.com",
     password: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // bcrypt hash for "password"
     role: "admin",
     library: [],
     createdAt: new Date(),
     updatedAt: new Date()
   })
   ```

### Option 3: Register through the frontend

You can also register as an admin through the frontend registration form by selecting "Admin" as the role.

**Important:** After first login, please change the default password for security!

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Books (Public)
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get book by ID

### Books (Admin Only)
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

### User Library (Authenticated Users)
- `POST /api/books/:bookId/library` - Add book to library
- `GET /api/books/library/my` - Get user's library

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Books**: View all available books
3. **View Details**: Click on any book to see full details
4. **Add to Library**: Authenticated users can add books to their personal library
5. **Admin Features**: Admin users can create, edit, and delete books from the admin dashboard

## Development

### Running in Development Mode
- Backend: `npm run dev` (with nodemon for auto-restart)
- Frontend: `npm start` (with hot reload)

### Building for Production
```bash
# Backend
npm run build  # (if you add a build script)

# Frontend
npm run build
```

## Security Notes

- JWT tokens are stored in localStorage
- Passwords are hashed with bcrypt
- Role-based middleware protects sensitive routes
- CORS is configured for cross-origin requests

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
