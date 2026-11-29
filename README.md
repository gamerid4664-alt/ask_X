# ask_X — Think Beyond

A simple, thoughtfully designed AI assistant built with **HTML, CSS, JavaScript, Node.js, and Express**.

ask_X provides a clean space to ask questions, explore ideas, and interact with an AI-powered assistant.

## Overview

ask_X is a personal AI chatbot project developed to explore full-stack JavaScript development and AI API integration.

The project combines a minimal, responsive frontend with a Node.js backend that handles chat requests and communicates with an AI API.

## Features

- Clean and minimal user interface
- Responsive layout
- Real-time chat interaction through an API request
- Dynamic message rendering
- Backend API integration using Express
- Environment variable support for API credentials
- Custom visual identity and color palette

## Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript (ES6+)

**Backend**
- Node.js
- Express.js
- OpenAI SDK
- dotenv

## Project Structure

```text
ask_X/
│
├── public/
│   ├── images/
│   │   └── ask-x-logo.png
│   ├── index.html
│   ├── style.css
│   └── index.js
│
├── server.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd ask_X
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
OPENAI_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your API key.

**Important:** Never commit your `.env` file or expose your API key publicly.

### 5. Start the server

```bash
node server.js
```

### 6. Open the application

Visit:

```text
http://localhost:3000
```

## API Endpoint

The backend exposes the following endpoint:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/chat` | Processes user questions and returns AI responses |

Example request:

```json
{
  "question": "What is artificial intelligence?"
}
```

Example response:

```json
{
  "answer": "Artificial intelligence is..."
}
```

## Design Philosophy

ask_X follows a minimal and editorial design approach.

The interface uses a natural color palette:

| Color | Hex Code |
|---|---|
| Olive | `#606C38` |
| Forest Green | `#283618` |
| Cream | `#FEFAE0` |
| Ochre | `#DDA15E` |
| Clay | `#BC6C25` |

The goal is to create a distraction-free environment for meaningful conversations.

## Learning Goals

This project is also part of my journey toward becoming a full-stack developer and AI engineer.

Through ask_X, I'm exploring:

- REST API development
- Express.js and backend architecture
- Frontend and backend communication
- Promises, Fetch API, and asynchronous JavaScript
- Environment variables and API security
- AI API integration

## Future Improvements

- Conversation history
- Streaming AI responses
- Loading indicators
- Error handling and improved validation
- Markdown response rendering
- User authentication
- Persistent chat storage

## Project Status

🚧 **Under Development**

ask_X is an evolving project. More features and improvements will be added as development progresses.

---

**Think Beyond. Ask with Curiosity.**