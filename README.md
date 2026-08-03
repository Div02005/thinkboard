# Thinkboard 🧠

> A fast, modern full-stack note-taking application with Upstash Redis API rate limiting and a responsive Tailwind/DaisyUI interface.

## 🔗 Live Demo
> **Live Site:** [https://your-thinkboard-app.onrender.com](#) *(Placeholder - add deployed link here)*

---

## ✨ Features
* **Full CRUD Note Management:** Create, view, update, and delete rich notes instantly.
* **API Rate Limiting:** Protected backend routes using **Upstash Redis** to prevent abuse and excessive requests.
* **Responsive UI:** Built with **Tailwind CSS** and **DaisyUI** for seamless desktop and mobile experiences.
* **Real-time Feedback:** Instant user action alerts via `react-hot-toast`.
* **Single-Service Production Architecture:** Express serves built Vite static assets in production from a single origin.

---

## 📁 Folder Structure

```text
thinkboard/
├── backend/
│   ├── src/
│   │   ├── config/       # Database & Upstash Redis configuration
│   │   ├── controllers/  # Route logic for note CRUD operations
│   │   ├── middleware/   # Rate limiting & error handling middleware
│   │   ├── models/       # Mongoose note schema
│   │   └── routes/       # API endpoints (/api/notes)
│   └── server.js         # Entry point & production static file server
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable DaisyUI UI components
│   │   ├── pages/        # CreatePage, NoteDetailPage, HomePage
│   │   └── lib/          # Axios/API utilities
│   ├── package.json
│   └── vite.config.js
└── package.json          # Root orchestration scripts
