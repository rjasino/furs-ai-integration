# FURS AI Integration - Lost Animal Similarity Checker

A full-stack application that uses AI to check similarity between lost animal reports. The system helps identify potential duplicate reports by comparing text descriptions using Hugging Face's sentence transformer models.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Technologies Used](#technologies-used)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

This application consists of two main components:

- **Backend API** (`furs-api`): Express.js server that interfaces with Hugging Face's AI models
- **Frontend** (`furs-frontend`): React + Vite application for user interaction

## ✨ Features

- Real-time similarity checking between two text descriptions
- AI-powered text comparison using sentence transformers
- Duplicate detection with visual indicators
- Clean and intuitive user interface
- RESTful API architecture

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- A **Hugging Face API token** - [Get one here](https://huggingface.co/settings/tokens)
- A code editor (VS Code recommended)

## 📁 Project Structure

```
furs-project/
├── furs-api/              # Backend API
│   ├── .env              # Environment variables (API keys)
│   ├── .gitignore
│   ├── index.js          # Main server file
│   └── package.json      # Backend dependencies
│
└── furs-frontend/        # Frontend application
    ├── public/
    ├── src/
    │   ├── api.js        # API client functions
    │   ├── App.jsx       # Main React component
    │   ├── App.css
    │   ├── main.jsx
    │   └── index.css
    ├── .gitignore
    ├── index.html
    ├── package.json      # Frontend dependencies
    └── vite.config.js    # Vite configuration
```

## 🚀 Installation

### Step 1: Clone or Download the Project

If you haven't already, navigate to the project directory:

```powershell
cd c:\Users\Arohbi\Documents\CIIT\furs-project
```

### Step 2: Install Backend Dependencies

Navigate to the backend folder and install dependencies:

```powershell
cd furs-api
npm install
```

This will install:

- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variable management
- `nodemon` - Development server with auto-restart

### Step 3: Install Frontend Dependencies

Navigate to the frontend folder and install dependencies:

```powershell
cd ..\furs-frontend
npm install
```

This will install:

- `react` & `react-dom` - React framework
- `vite` - Build tool and dev server
- ESLint and related tools

## ⚙️ Configuration

### Backend Configuration

1. **Navigate to the backend folder:**

   ```powershell
   cd c:\Users\Arohbi\Documents\CIIT\furs-project\furs-api
   ```

2. **Create/Edit the `.env` file:**

   The `.env` file should contain:

   ```env
   PORT=3000
   HF_API_TOKEN=your_huggingface_api_token_here
   ```

3. **Get your Hugging Face API Token:**

   - Go to [Hugging Face](https://huggingface.co/)
   - Sign up or log in
   - Navigate to Settings → Access Tokens
   - Create a new token (read access is sufficient)
   - Copy the token and paste it in the `.env` file

   **Important:** Keep your API token secure and never commit it to version control!

### Frontend Configuration

The frontend is pre-configured to connect to `http://localhost:3000`. If you change the backend port, update the API URL in:

- `furs-frontend/src/api.js` (line with fetch URL)

## 🏃 Running the Application

You'll need **two terminal windows** - one for the backend and one for the frontend.

### Terminal 1: Start the Backend Server

```powershell
cd c:\Users\Arohbi\Documents\CIIT\furs-project\furs-api
npm run dev
```

You should see:

```
✅ Server running on http://localhost:3000
```

### Terminal 2: Start the Frontend Development Server

```powershell
cd c:\Users\Arohbi\Documents\CIIT\furs-project\furs-frontend
npm run dev
```

You should see output similar to:

```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Access the Application

Open your web browser and navigate to:

```
http://localhost:5173
```

## 💡 Usage

1. **Enter First Report:**

   - Type or paste the first lost animal report in the "Report 1" textarea

2. **Enter Second Report:**

   - Type or paste the second lost animal report in the "Report 2" textarea

3. **Check Similarity:**

   - Click the "Check Similarity" button

4. **View Results:**
   - The similarity score (0.00 to 1.00) will be displayed
   - Score > 0.85: ⚠️ Possibly a duplicate!
   - Score ≤ 0.85: ✅ Looks unique

### Example Reports to Try

**Report 1:**

```
Lost golden retriever, male, 3 years old, wearing a blue collar. Last seen near Central Park on Monday afternoon.
```

**Report 2:**

```
Found a male golden retriever with a blue collar around Central Park area on Monday. Approximately 3 years old.
```

These should return a high similarity score indicating they likely refer to the same animal.

## 📚 API Documentation

### Endpoint: Check Similarity

**URL:** `POST /api/similarity`

**Request Body:**

```json
{
  "text1": "First text description",
  "text2": "Second text description"
}
```

**Response:**

```json
{
  "similarity": [0.9234567]
}
```

**Error Response:**

```json
{
  "error": "Error message description"
}
```

**Status Codes:**

- `200` - Success
- `500` - Server error (check API token and network)

## 🛠️ Technologies Used

### Backend

- **Express.js 5.1.0** - Web framework
- **Node.js** - Runtime environment
- **Hugging Face API** - AI/ML model (sentence-transformers/all-MiniLM-L6-v2)
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

### Frontend

- **React 19.1.1** - UI framework
- **Vite 7.1.7** - Build tool and dev server
- **JavaScript (ES6+)** - Programming language

## 🐛 Troubleshooting

### Backend Issues

**Problem:** Server won't start

- **Solution:** Check if port 3000 is already in use. Change the port in `.env` file.

**Problem:** "Hugging Face API error"

- **Solution:**
  - Verify your `HF_API_TOKEN` in the `.env` file
  - Ensure you have internet connectivity
  - Check if your token has the correct permissions

**Problem:** CORS errors in browser console

- **Solution:** Verify the CORS origin in `index.js` matches your frontend URL (default: `http://localhost:5173`)

### Frontend Issues

**Problem:** "Cannot connect to backend"

- **Solution:**
  - Ensure the backend server is running on port 3000
  - Check the API URL in `src/api.js`

**Problem:** Page not loading

- **Solution:**
  - Clear browser cache
  - Check browser console for errors
  - Ensure all dependencies are installed (`npm install`)

**Problem:** Build errors

- **Solution:** Delete `node_modules` folder and `package-lock.json`, then run `npm install` again

### General Issues

**Problem:** Module not found errors

- **Solution:** Run `npm install` in both `furs-api` and `furs-frontend` directories

**Problem:** Port already in use

- **Solution:**
  - Kill the process using the port
  - Or change the port in configuration files

## 📝 Notes

- The application uses the `sentence-transformers/all-MiniLM-L6-v2` model for similarity checking
- Similarity scores range from 0 (completely different) to 1 (identical)
- The threshold of 0.85 for duplicate detection can be adjusted in `App.jsx`
- Keep your `.env` file secure and never commit it to version control

## 👥 Credits

**Author:** arohbi  
**Repository:** furs-ai-integration

---

For questions or issues, please check the troubleshooting section or review the application logs.
