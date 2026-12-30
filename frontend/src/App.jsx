
import { useState } from "react";
import "./App.css";

function App() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [analysis, setAnalysis] = useState(null);

  // Handle resume selection
  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    setMessage("");
    setAnalysis(null);

    if (!selectedFile) {
      setResume(null);
      return;
    }

    if (selectedFile.type !== "application/pdf") {
      alert("Please upload a PDF file!");
      event.target.value = "";
      setResume(null);
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5 MB!");
      event.target.value = "";
      setResume(null);
      return;
    }

    setResume(selectedFile);
  };

  // Upload resume and analyze using Gemini
  const handleUpload = async () => {
    if (!resume) {
      alert("Please select a resume first!");
      return;
    }

    if (!jobDescription.trim()) {
      alert("Please enter a Job Description!");
      return;
    }

    const formData = new FormData();

    formData.append("resume", resume);
    formData.append("jobDescription", jobDescription);

    try {
      setLoading(true);
      setMessage("Analyzing your resume...");
      setAnalysis(null);

      const response = await
       fetch("https://ai-resume-analyzer-t7ag.onrender.com/api/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Analysis failed!");
      }

      setAnalysis(data.analysis);
      setMessage(data.message);

    } catch (error) {
      console.error("Analysis error:", error);
      setMessage(error.message || "Something went wrong!");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">

      {/* Header */}
      <header className="app-header">
        <h1>AI Resume Analyzer</h1>
        <p>
          Analyze your resume against a job description
          using Artificial Intelligence.
        </p>
      </header>

      {/* Resume Upload Section */}
      <main className="upload-card">
        <h2>Upload Your Resume</h2>

        <input
          className="file-input"
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
        />

        {resume && (
          <p className="file-info">
            Selected: {resume.name} (
            {(resume.size / 1024).toFixed(2)} KB)
          </p>
        )}

        <h2>Enter Job Description</h2>

        <textarea
          className="job-description"
          placeholder="Paste the job description here..."
          value={jobDescription}
          onChange={(event) =>
            setJobDescription(event.target.value)
          }
          rows="8"
        />

        <button
          className="analyze-button"
          onClick={handleUpload}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Analyze My Resume"}
        </button>

        {message && (
          <p className="status-message">{message}</p>
        )}
      </main>

      {/* AI Analysis Results */}
      {analysis && (
        <section className="results-container">

          <h2 className="results-heading">
            Resume Analysis Results
          </h2>

          <div className="score-card">
            <h3>Resume Compatibility Score</h3>

           <div className="score-number">
  {analysis.score}%
</div>

<div className="score-progress">
  <div
    className="score-progress-fill"
    style={{
      width: `${Math.min(100, Math.max(0, Number(analysis.score) || 0))}%`,
    }}
  />
</div>

            <p>Indicative AI-generated score</p>
          </div>

          <div className="result-card">
            <h3>Overall Summary</h3>
            <p>{analysis.summary}</p>
          </div>

          <div className="result-card">
            <h3>Matched Skills</h3>

            {analysis.matchedSkills?.length > 0 ? (
              <ul>
                {analysis.matchedSkills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            ) : (
              <p>No matching skills identified.</p>
            )}
          </div>

          <div className="result-card">
            <h3>Missing Skills</h3>

            {analysis.missingSkills?.length > 0 ? (
              <ul>
                {analysis.missingSkills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            ) : (
              <p>No major missing skills identified.</p>
            )}
          </div>

          <div className="result-card">
            <h3>Resume Strengths</h3>

            <ul>
              {analysis.strengths?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="result-card">
            <h3>Improvement Suggestions</h3>

            <ul>
              {analysis.suggestions?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <p className="disclaimer">
            This AI-generated score is an indicative assessment,
            not a guarantee of passing an employer's ATS.
          </p>

        </section>
      )}

    </div>
  );
}

export default App;
