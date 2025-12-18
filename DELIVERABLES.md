# MERN Book Library - Project Deliverables

## ✅ Checklist

### 1. Source Code
- [x] Complete project in `book-mern-lab` folder
- [x] Backend: Express + MongoDB + Mongoose
- [x] Frontend: React + Axios
- [x] Ready to ZIP or push to GitHub

### 2. Screenshots Needed

#### A. Frontend UI Screenshot
**What to capture:**
- Browser showing the Book Library interface
- Form with input fields (Title, Author, Year, Genre)
- List of books displayed
- Edit and Delete buttons visible

**How to get it:**
```bash
cd frontend
npm start
```
Then take screenshot of http://localhost:3000

---

#### B. Backend Terminal Screenshot
**What to capture:**
Terminal showing:
```
🚀 Server running on port 5000
✅ MongoDB Atlas Connected
```

**How to get it:**
```bash
cd backend
npm run dev
```
Take screenshot when both messages appear

---

#### C. Atlas Database View
**What to capture:**
- MongoDB Atlas dashboard
- "books" collection visible
- Sample documents showing book data

**How to get it:**
1. Login to MongoDB Atlas
2. Click "Browse Collections"
3. Navigate to your database → books collection
4. Take screenshot showing the documents

---

## 📝 Short Explanations

### 1. How MongoDB Atlas Was Created

**Step-by-step process:**

1. **Account Setup:**
   - Visited mongodb.com/atlas
   - Created free account
   - Verified email

2. **Cluster Creation:**
   - Clicked "Build a Database"
   - Selected FREE tier (M0)
   - Chose cloud provider (AWS/Google/Azure)
   - Selected region closest to location
   - Named cluster "Cluster0"

3. **Security Configuration:**
   - Created database user (username: admin)
   - Set password
   - Added IP address to whitelist (0.0.0.0/0 for development)

4. **Connection String:**
   - Clicked "Connect" → "Connect your application"
   - Copied connection string
   - Replaced <password> with actual password
   - Added to backend/.env file

**Result:** Cloud-hosted MongoDB database ready for CRUD operations

---

### 2. How Express Routes Were Defined

**Architecture:**

```javascript
// server.js structure:

1. Import dependencies
   - express, mongoose, cors, dotenv
   - Book model

2. Middleware setup
   - express.json() - Parse JSON bodies
   - cors() - Enable cross-origin requests

3. Database connection
   - mongoose.connect() with Atlas URI
   - Promise handlers for success/error

4. RESTful API Routes:

   GET /books
   - Purpose: Retrieve all books
   - Method: Book.find()
   - Returns: JSON array of books

   POST /books
   - Purpose: Add new book
   - Method: new Book(req.body).save()
   - Returns: Success message

   PUT /books/:id
   - Purpose: Update existing book
   - Method: Book.findByIdAndUpdate()
   - Uses: req.params.id for targeting
   - Returns: Success message

   DELETE /books/:id
   - Purpose: Remove book
   - Method: Book.findByIdAndDelete()
   - Uses: req.params.id for targeting
   - Returns: Success message

5. Server start
   - app.listen() on PORT 5000
```

**Key Concepts:**
- **RESTful design:** HTTP methods match CRUD operations
- **Async/await:** Handle database operations asynchronously
- **Mongoose methods:** Simplified MongoDB queries
- **Route parameters:** `:id` captures book ID from URL

---

### 3. How React Consumed API Using Axios

**Component Architecture:**

#### **BookForm.js - CREATE Operation**
```javascript
Flow:
1. User fills form inputs
2. onChange updates state via updateInput()
3. onSubmit triggers saveBook()
4. axios.post() sends data to backend
5. reload() refreshes book list
```

**Key Code:**
```javascript
await axios.post("http://localhost:5000/books", book);
```
- Sends POST request with book object
- Backend creates new document
- Triggers parent component refresh

---

#### **BookList.js - READ, UPDATE, DELETE Operations**

**READ (GET):**
```javascript
const getBooks = async () => {
  const res = await axios.get("http://localhost:5000/books");
  setBooks(res.data);
};
```
- Fetches all books on component mount
- useEffect() triggers on refetch prop change
- Updates state with response data

**UPDATE (PUT):**
```javascript
const editBook = async id => {
  const title = prompt("New title:");
  const genre = prompt("New genre:");
  await axios.put(`http://localhost:5000/books/${id}`, { title, genre });
  getBooks();
};
```
- Captures new values via prompt
- Sends PUT request with book ID in URL
- Refreshes list after update

**DELETE:**
```javascript
const deleteBook = async id => {
  await axios.delete(`http://localhost:5000/books/${id}`);
  getBooks();
};
```
- Sends DELETE request with book ID
- Refreshes list after deletion

---

#### **App.js - State Management**
```javascript
const [refresh, setRefresh] = useState(0);
const reload = () => setRefresh(refresh + 1);
```
- Parent component manages refresh state
- Passes reload() to BookForm
- Passes refresh value to BookList
- Changing refresh triggers useEffect in BookList

---

**Axios Benefits:**
- ✅ Promise-based HTTP client
- ✅ Automatic JSON parsing
- ✅ Clean async/await syntax
- ✅ Works in browser and Node.js
- ✅ Interceptors for error handling

**Data Flow:**
```
User Action → React Component → Axios Request → Express Route → 
MongoDB Operation → Response → Axios → Update React State → Re-render UI
```

---

## 🚀 Running the Project

### Terminal 1 - Backend:
```bash
cd book-mern-lab/backend
npm run dev
```

### Terminal 2 - Frontend:
```bash
cd book-mern-lab/frontend
npm start
```

### Test the App:
1. Add a book via form
2. See it appear in list
3. Click Edit to modify
4. Click Delete to remove
5. Check MongoDB Atlas to see data

---

## 📦 Creating ZIP for Submission

**Option 1: Manual ZIP**
1. Right-click `book-mern-lab` folder
2. Send to → Compressed (zipped) folder
3. Name it: `YourName_MERN_BookLibrary.zip`

**Option 2: Exclude node_modules (Recommended)**
Create ZIP with only source code:
- Include: src/, models/, *.js, *.json, .env
- Exclude: node_modules/, build/

**Option 3: GitHub**
```bash
cd book-mern-lab
git init
git add .
git commit -m "MERN Book Library System"
git remote add origin YOUR_GITHUB_URL
git push -u origin main
```

---

## 📋 Final Submission Checklist

- [ ] Source code (ZIP or GitHub link)
- [ ] Screenshot: Frontend UI with books displayed
- [ ] Screenshot: Backend terminal showing MongoDB connected
- [ ] Screenshot: MongoDB Atlas showing books collection
- [ ] Explanation document (this file or separate doc)
- [ ] README.md with setup instructions

**Bonus Points:**
- [ ] Add sample data in screenshots
- [ ] Show multiple books in list
- [ ] Demonstrate edit/delete functionality
- [ ] Include error handling examples

---

## 🎯 Grading Criteria Coverage

| Requirement | Status | Evidence |
|-------------|--------|----------|
| MongoDB Atlas Setup | ✅ | Connection string in .env |
| Express CRUD Routes | ✅ | server.js with 4 endpoints |
| Mongoose Model | ✅ | models/Book.js |
| React Components | ✅ | BookForm.js, BookList.js |
| Axios Integration | ✅ | API calls in both components |
| Full CRUD Functionality | ✅ | Create, Read, Update, Delete |
| CORS Configuration | ✅ | Backend allows frontend requests |
| State Management | ✅ | useState, useEffect hooks |

---

Good luck with your submission! 🚀
