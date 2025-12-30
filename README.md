# 🚀 BeyondChats – Full Stack Web Developer Intern Assignment

## 📌 Project Overview
This project is developed as part of the **Full Stack Web Developer Intern Assignment** for **BeyondChats**.  
The objective is to demonstrate end-to-end full stack development skills including **web scraping, backend API design, AI-powered content generation, and frontend development**.

The implementation strictly follows the tasks and phases provided by BeyondChats.

---

## 🧠 Problem Statement
BeyondChats required a system that can:
1. Scrape blog articles from their website.
2. Store and manage articles using APIs.
3. Improve article quality using AI by comparing with top Google-ranked blogs.
4. Display both original and updated articles in a professional frontend UI.

This repository fulfills **all the above requirements**.

---

## 🧩 Phase-wise Implementation

---

## 🔹 Phase 1: Article Scraping & CRUD APIs

### ✅ Objectives
- Scrape the **5 oldest articles** from the BeyondChats blog.
- Store scraped articles in a database.
- Create full **CRUD APIs** for article management.

### ✅ Implementation
- Articles scraped from:  
  https://beyondchats.com/blogs/
- Extracted:
  - Article title
  - URL
  - Content
- Stored using **MongoDB**
- APIs built using **Node.js & Express**

### 🔧 APIs Created
| Method | Endpoint | Description |
|------|---------|-------------|
| GET | `/api/articles` | Fetch all articles |
| POST | `/api/articles` | Create new article |
| PUT | `/api/articles/:id` | Update article |
| DELETE | `/api/articles/:id` | Delete article |

---

## 🔹 Phase 2: AI-Powered Article Enhancement

### ✅ Objectives
- Fetch articles using APIs from Phase 1
- Search article titles on **Google**
- Select **top 2 ranking articles** from other websites
- Scrape their main content
- Use **LLM (Gemini API)** to enhance original articles
- Publish updated articles using existing APIs
- Add reference links at the bottom

### ✅ Implementation
- Google Search performed using **SerpAPI**
- Article content scraped using **Cheerio**
- AI rewriting done using **Google Gemini LLM**
- Enhanced articles stored as updated versions
- Reference links cited clearly

### 🔁 Automation
- Entire Phase 2 implemented as a **Node.js automation script**

---

## 🔹 Phase 3: React Frontend

### ✅ Objectives
- Build a frontend UI to display:
  - Original articles
  - AI-updated articles
- Ensure responsive and professional design

### ✅ Implementation
- Built using **React + Vite**
- Styled with **Tailwind CSS**
- Data fetched using **Axios**
- Clean card-based UI with updated article indicators

---

## 🏗️ Tech Stack

### 🔙 Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Axios
- Cheerio
- dotenv

### 🤖 AI & Automation
- Google Gemini API
- SerpAPI (Google Search)

### 🎨 Frontend
- React (Vite)
- Tailwind CSS
- Axios

---

## ⚙️ Project Architecture

(See `frontend/` and `backend/` directories for detailed implementation)

---

# 💻 Frontend Setup & Usage

## 📦 Installation

Prerequisites: Node.js (v14+ recommended) and npm.

1.  **Clone the repository** (if you haven't already):
    ```bash
    git clone <repository-url>
    cd frontend
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

## ⚙️ Configuration

Create a `.env` file in the `frontend` root directory to configure the backend connection.

```env
VITE_API_URL=http://localhost:4000/api
```

- `VITE_API_URL`: The base URL of your backend API. Defaults to `http://localhost:4000/api` if not set.

## 🏃‍♂️ Running Locally

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## 🏗️ Build for Production

To create an optimized production build:

```bash
npm run build
```

The output will be in the `dist/` directory, ready to be deployed to Vercel, Netlify, or any static host.

## 📂 Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components (e.g., ArticleCard)
│   ├── pages/           # Page components (e.g., Home)
│   ├── services/        # API service configuration (Axios)
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles (Tailwind directives)
├── .env                 # Environment variables
├── package.json         # Dependencies and scripts
└── vite.config.js       # Vite configuration
```

## 🤝 Contributing

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.
