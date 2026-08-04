# 📚 Bibliora

A modern **MERN Stack Book Management System** that allows users to manage their personal library with a clean, responsive, and intuitive interface.

![Bibliora Screenshot](frontend/public/home.png)
---

## ✨ Features

- 📖 View all books in a responsive table
- ➕ Add new books
- ✏️ Edit existing books
- 🗑️ Delete books
- 🔍 View detailed book information
- 📄 Pagination for better performance
- 📱 Fully responsive design
- 🎨 Modern UI built with Tailwind CSS

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- Tailwind CSS
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

---

## 📂 Project Structure

```
Bibliora/
│
├── client/          # React Frontend
├── server/          # Express Backend
└── README.md
```

---

## 📸 Preview

### Home Page

> Displays all books with pagination and CRUD actions.

![Home](frontend/public/home.png)

---

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/your-username/bibliora.git
cd bibliora
```

### Install dependencies

#### Backend

```bash
cd server
npm install
```

#### Frontend

```bash
cd client
npm install
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

---

## ▶️ Run the application

### Start the backend

```bash
cd server
npm run dev
```

### Start the frontend

```bash
cd client
npm run dev
```

The frontend will run on:

```
http://localhost:5173
```

The backend will run on:

```
http://localhost:3000
```

---

## 📌 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/books` | Get all books |
| GET | `/books/:id` | Get a single book |
| POST | `/books` | Create a book |
| PUT | `/books/:id` | Update a book |
| DELETE | `/books/:id` | Delete a book |

---

## 🎯 Future Improvements

- User Authentication
- Search & Filtering
- Book Categories
- Favorite Books
- Dark Mode
- Image Uploads
- Dashboard Analytics

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repository and submit a pull request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Mohamed Sharaf**

- GitHub: https://github.com/your-username
- LinkedIn: https://linkedin.com/in/your-profile
