# MERN Book Library System

## 🚀 Quick Start Guide

### 1. Setup MongoDB Atlas
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account and cluster
3. Get your connection string
4. Replace `mongodb_connection_string_here` in `backend/.env` with your actual connection string

### 2. Start Backend Server
```bash
cd backend
npm run dev
```
Expected output:
```
🚀 Server running on port 5000
✅ MongoDB Atlas Connected
```

### 3. Start Frontend (New Terminal)
```bash
cd frontend
npm start
```
Opens browser at http://localhost:3000

## 📁 Project Structure
```
book-mern-lab/
├── backend/
│   ├── models/Book.js
│   ├── server.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── BookForm.js
    │   │   └── BookList.js
    │   └── App.js
    └── package.json
```

## 🧪 Testing the App

### Add a Book:
- Title: "The Great Gatsby"
- Author: "F. Scott Fitzgerald"
- Year: 1925
- Genre: "Fiction"

### Features:
- ✅ Add new books
- ✅ View all books
- ✅ Edit book title/genre
- ✅ Delete books
- ✅ Real-time updates

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/books` | Get all books |
| POST | `/books` | Add new book |
| PUT | `/books/:id` | Update book |
| DELETE | `/books/:id` | Delete book |

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Check your connection string in `.env`
- Ensure your IP is whitelisted in MongoDB Atlas
- Verify username/password are correct

**CORS Error:**
- Backend includes CORS middleware
- Frontend runs on port 3000, backend on 5000

**Port Already in Use:**
- Backend: Change PORT in `.env`
- Frontend: Use `set PORT=3001 && npm start`