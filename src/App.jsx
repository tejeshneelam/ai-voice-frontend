import { useState } from "react";
import "./App.css";

export default function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Upload an audio file");

    setResult(null);
    setLoading(true);
    setProgress(0);

    let fakeProgress = 0;
    const interval = setInterval(() => {
      fakeProgress += Math.random() * 4;
      if (fakeProgress < 95) {
        setProgress(fakeProgress);
      }
    }, 400);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
      const res = await fetch(`${apiUrl}/summarize-audio`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      clearInterval(interval);
      setProgress(100);
      setResult(data);
    } catch (err) {
      clearInterval(interval);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="container">

        <nav className="nav">
          <h2>🎙 NotesAI</h2>
          <button className="nav-btn">Sign in</button>
        </nav>

        <section className="hero">
          <h1>AI-Powered Voice Note Taking</h1>
          <p>
            Convert voice into <span>organized summaries</span> and
            <span> clear action items</span>.
          </p>
        </section>

        <section className="glass-card">
          <Progress progress={progress} />

          <div className="upload-area">
            <input
              type="file"
              accept="audio/*"
              onChange={(e) => setFile(e.target.files[0])}
            />
            <p>Drag & drop or click to upload audio</p>
          </div>

          <button className="primary" onClick={handleUpload} disabled={loading}>
            {loading ? "Processing..." : "Generate Summary"}
          </button>
        </section>

        {result && (
          <section className="output">
            <div className="box">
              <h3>Transcript</h3>
              <p>{result.transcription}</p>
            </div>

            <div className="box">
              <h3>Summary & Action Items</h3>
              <pre>{result.summary}</pre>
            </div>
          </section>
        )}

      </div>
    </div>
  );
}

function Progress({ progress }) {
  if (progress === 0) return null;

  return (
    <div className="progress">
      <div className="track">
        <div className="fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="labels">
        <span>Upload</span>
        <span>Transcribe</span>
        <span>Summarize</span>
      </div>
    </div>
  );
}
