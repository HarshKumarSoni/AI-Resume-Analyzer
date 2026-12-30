# AI Resume Analyzer

An AI-powered web application that analyzes resumes against job descriptions and provides personalized feedback to help candidates improve their resumes.

## Features

- Upload resumes in PDF format.
- Enter a job description for comparison.
- Extract text from PDF resumes.
- Analyze resumes using Google Gemini AI.
- Generate an indicative resume compatibility score.
- Identify matched and missing skills.
- Highlight resume strengths.
- Provide practical improvement suggestions.
- Responsive and user-friendly interface.

## Tech Stack

### Frontend
- React.js
- Vite
- CSS

### Backend
- Node.js
- Express.js
- Multer
- PDF-Parse

### AI Integration
- Google Gemini API

## Project Structure

```text
AI-Resume-Analyzer/
├── frontend/
│   ├── src/
│   └── package.json
├── backend/
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/HarshKumarSoni/AI-Resume-Analyzer.git
cd AI-Resume-Analyzer
```

### 2. Install and start the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

Start the backend:

```bash
npm run dev
```

### 3. Install and start the frontend

Open another terminal:

```bash
cd AI-Resume-Analyzer/frontend
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

http://localhost:5173

## How It Works

1. Upload a PDF resume.
2. Enter the target job description.
3. The backend receives the resume and job description.
4. PDF-Parse extracts the resume text.
5. Gemini AI evaluates the resume against the job description.
6. The backend returns structured analysis results.
7. The frontend displays the score, matched skills, missing skills, strengths and suggestions.

## Security

- API keys are stored in environment variables.
- Environment files are excluded from Git.
- PDF uploads are limited to 5 MB.

## Disclaimer

The AI-generated compatibility score is an indicative assessment and does not guarantee passing an employer's Applicant Tracking System (ATS).

## Author

Harsh Kumar Soni

GitHub: [HarshKumarSoni](https://github.com/HarshKumarSoni)
