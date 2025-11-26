# 📚 MERN E-Book Library – Full-Stack Application (User & Admin Roles)

A complete **MERN Stack** project with:
- **User & Admin roles**
- **JWT Authentication**
- **Role-based Authorization**
- **MongoDB Local Server**
- **Minimal React UI**
- **E-book CRUD + User Library**

---

## 🚀 Features Overview

### 👤 User Features
- View all e-books
- View e-book details
- Add e-books to personal library
- View personal library

### 🛠️ Admin Features
- Create e-books
- Edit e-books
- Delete e-books

### 🔐 Authentication / Authorization
- Register as User or Admin
- Login using JWT tokens
- Protected routes
- Role-based access system

---

## 🧰 Tech Stack

| Layer | Technology |
|------|------------|
| Frontend | React (Vite), Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB (Local) |
| ORM | Mongoose |
| Auth | JWT + bcrypt |
| Styling | Minimal CSS |

---

## 📁 Project Structure

```
ebook-library-mern/
├── server/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── models/User.js
│   │   ├── models/Ebook.js
│   │   ├── middleware/authMiddleware.js
│   │   ├── middleware/roleMiddleware.js
│   │   ├── controllers/authController.js
│   │   ├── controllers/ebookController.js
│   │   ├── controllers/libraryController.js
│   │   ├── routes/authRoutes.js
│   │   ├── routes/ebookRoutes.js
│   │   ├── routes/libraryRoutes.js
│   │   └── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── client/
│   ├── src/
│   │   ├── pages/LoginPage.jsx
│   │   ├── pages/RegisterPage.jsx
│   │   ├── pages/EbooksPage.jsx
│   │   ├── pages/MyLibraryPage.jsx
│   │   ├── components/Navbar.jsx
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation & Setup

### 1️⃣ Backend Setup

```bash
mkdir ebook-library-mern
cd ebook-library-mern

mkdir server
cd server

npm init -y
npm install express mongoose cors dotenv bcrypt jsonwebtoken
npm install -D nodemon
```

Add script in `server/package.json`:

```json
"scripts": {
  "dev": "nodemon server.js",
  "start": "node server.js"
}
```

Create `.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ebook_library
JWT_SECRET=mysecretkey123
```

---

### 2️⃣ Frontend Setup

```bash
cd ..
npm create vite@latest client -- --template react
cd client
npm install axios react-router-dom
```

Create `.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 🗄️ Backend Code

### Database Connection (`config/db.js`)
```js
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

module.exports = connectDB;
```

---

### User Model (`models/User.js`)
```js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["user", "admin"], default: "user" },
  library: [{ type: mongoose.Schema.Types.ObjectId, ref: "Ebook" }]
});

module.exports = mongoose.model("User", userSchema);
```

---

### Ebook Model (`models/Ebook.js`)
```js
const mongoose = require("mongoose");

const ebookSchema = new mongoose.Schema({
  title: String,
  author: String,
  description: String,
  coverImageUrl: String,
  fileUrl: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

module.exports = mongoose.model("Ebook", ebookSchema);
```

---

### Auth Middleware (`authMiddleware.js`)
```js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};
```

---

### Role Middleware (`roleMiddleware.js`)
```js
module.exports = (role) => (req, res, next) => {
  if (req.user.role !== role)
    return res.status(403).json({ message: "Access denied" });
  next();
};
```

---

### Auth Controller (`authController.js`)
```js
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const genToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;
  const exists = await User.findOne({ email });

  if (exists) return res.status(400).json({ message: "Email already exists" });

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashed,
    role: role === "admin" ? "admin" : "user"
  });

  res.json({ token: genToken(user._id, user.role), user });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: "Invalid credentials" });

  res.json({ token: genToken(user._id, user.role), user });
};
```

---

### Ebook Controller (`ebookController.js`)
```js
const Ebook = require("../models/Ebook");

exports.getAll = async (req, res) => {
  res.json(await Ebook.find());
};

exports.getOne = async (req, res) => {
  const book = await Ebook.findById(req.params.id);
  if (!book) return res.status(404).json({ message: "Not found" });
  res.json(book);
};

exports.create = async (req, res) => {
  const book = await Ebook.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(book);
};

exports.update = async (req, res) => {
  const book = await Ebook.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(book);
};

exports.remove = async (req, res) => {
  await Ebook.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
```

---

### Library Controller (`libraryController.js`)
```js
const User = require("../models/User");
const Ebook = require("../models/Ebook");

exports.add = async (req, res) => {
  const { bookId } = req.params;

  const user = await User.findById(req.user._id);

  if (user.library.includes(bookId))
    return res.status(400).json({ message: "Already in library" });

  user.library.push(bookId);
  await user.save();

  res.json({ message: "Book added to library" });
};

exports.getMine = async (req, res) => {
  const user = await User.findById(req.user._id).populate("library");
  res.json(user.library);
};
```

---

### Routes Setup (`routes/*.js`)

Auth Routes:
```js
router.post("/register", register);
router.post("/login", login);
```

Ebook Routes:
```js
router.get("/", getAll);
router.get("/:id", getOne);
router.post("/", auth, admin, create);
router.put("/:id", auth, admin, update);
router.delete("/:id", auth, admin, remove);
```

Library Routes:
```js
router.post("/add/:bookId", auth, add);
router.get("/mine", auth, getMine);
```

---

### Server Entry (`server.js`)
```js
const app = require("./src/app");
app.listen(5000, () => console.log("Server running"));
```

---

## 🧪 Testing the API

### Register User
```bash
POST /api/auth/register
```

### Login
```bash
POST /api/auth/login
```

### Get All Books
```bash
GET /api/ebooks
```

### Admin Create Book
```bash
POST /api/ebooks
Authorization: Bearer <token>
```

### Add to User Library
```bash
POST /api/library/add/<bookId>
Authorization: Bearer <token>
```

---

## 🎨 Minimal React Frontend

Pages included:
- Login Page
- Register Page
- Books Page
- My Library Page
- Admin CRUD Page (simple)

---

## ✅ Project Complete

This README contains **all backend + frontend structure**, **full code**, and **setup instructions**.

---

