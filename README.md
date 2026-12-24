# Hashnode – Developer Blogging Platform

A full-stack developer blogging platform inspired by Hashnode, built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

## About the Project

Hashnode is a blogging platform designed for developers to share technical knowledge, publish articles, and connect with the developer community.

Users can securely register and log in, write technical blogs using Markdown, save drafts, publish articles, organize posts using technology tags, and manage their personal profiles.

## Features

- **User Authentication:** Secure registration and login using JWT and bcryptjs.
- **Create Blogs:** Write and publish technical blog posts.
- **Markdown Editor:** Write blogs with Markdown formatting and syntax-highlighted code snippets.
- **Draft Management:** Save blog posts as drafts and publish them later.
- **Blog Management:** Create, edit, and delete your own posts.
- **Public Feed:** Explore published blogs from different authors.
- **Search Functionality:** Search blogs by title.
- **Technology Tags:** Organize and filter blogs using tags.
- **Author Profiles:** View public developer profiles and their published articles.
- **Profile Settings:** Update name, bio, and avatar.
- **Protected Routes:** Restrict private pages to authenticated users.
- **Responsive UI:** Dark-themed interface with an expandable sidebar.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Requests | Axios |
| Routing | React Router DOM |
| Markdown | React Markdown |
| Code Highlighting | React Syntax Highlighter |
| Icons | Lucide React |

## Project Structure

```text
Hashnode/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .gitignore
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│   └── .gitignore
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/patelkrisha-dev/Hashnode.git
cd Hashnode
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Future Improvements

- Like and comment functionality
- Follow developers
- Bookmark articles
- Pagination
- Cloud image uploads

## Author

**Krisha Patel**

GitHub:(https://github.com/patelkrisha-dev)

## Project Note

This is an independent educational project inspired by Hashnode. It is not affiliated with or endorsed by Hashnode.
