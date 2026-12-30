# AI Resume Analyzer

An AI-powered full-stack web application that analyzes resumes against job descriptions and provides personalized feedback to help candidates improve their resumes and identify skill gaps.

## Live Demo

**[Visit AI Resume Analyzer](https://ai-resume-analyzer-glfusssq8-harsh-kumar-soni.vercel.app/)**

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

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- Multer
- PDF-Parse

**AI Integration**
- Google Gemini API

**Deployment**
- Vercel (Frontend)
- Render (Backend)

**Version Control**
- Git and GitHub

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

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

Start the backend:

```bash
npm run dev
```

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

`http://localhost:5173`

## How It Works

1. Upload a PDF resume.
2. Enter the target job description.
3. The frontend sends the resume and job description to the backend.
4. PDF-Parse extracts the resume text.
5. Gemini AI evaluates the resume against the job description.
6. The backend returns structured analysis results.
7. The frontend displays the compatibility score, matched skills, missing skills, strengths, and suggestions.

## Security

- API keys are stored in environment variables.
- Environment files are excluded from Git.
- PDF uploads are limited to 5 MB.
- API keys are not exposed in frontend source code.

## Disclaimer

The AI-generated compatibility score is an indicative assessment and does not guarantee passing an employer's Applicant Tracking System (ATS).

## Author

**Harsh Kumar Soni**

- GitHub: [HarshKumarSoni](https://github.com/HarshKumarSoni)
- Live Project: [AI Resume Analyzer](https://ai-resume-analyzer-glfusssq8-harsh-kumar-soni.vercel.app/)