import React, { useState } from "react";
import Editor from "@monaco-editor/react";
import API from "../services/api";
import "../interview.css";

function Interview() {

  const [question, setQuestion] = useState("");
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);
  const [testResults, setTestResults] = useState([]);
  const [difficulty, setDifficulty] = useState("easy");

  const startInterview = async () => {
    try {

      const res = await API.post("/interview/start", {
        difficulty
      });

      const q = res.data.question;

      if (typeof q === "string") {
        setQuestion(q);
      } else if (q?.question) {
        setQuestion(q.question);
      } else {
        setQuestion("No question received from server.");
      }

    } catch (error) {
      console.error(error);
    }
  };


  const runCode = async () => {

    try {

      const res = await fetch("http://localhost:5000/api/interview/run", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ code })
      });

      const data = await res.json();

      setOutput(data.stdout || data.output || data.stderr || "No Output");

    } catch (error) {
      console.error(error);
    }

  };


  const submitCode = async () => {

    try {

      const res = await API.post("/interview/feedback", {
        code,
        question
      });

      setFeedback(res.data.feedback);
      setScore(res.data.score);
      setTestResults(res.data.results || []);

    } catch (error) {
      console.error(error);
    }

  };


  return (

<div className="interview-container">

{/* HEADER */}
<div className="header">

<h1 className="title">AI Interview Simulator</h1>

<div className="score-box">
Score: {score}
</div>

</div>

{/* CONTROLS */}
<div className="controls">

<label>Select Difficulty:</label>

<select
className="difficulty-select"
value={difficulty}
onChange={(e) => setDifficulty(e.target.value)}
>
<option value="easy">Easy</option>
<option value="medium">Medium</option>
<option value="hard">Hard</option>
</select>

<button className="start-btn" onClick={startInterview}>
Start Interview
</button>

</div>

{/* MAIN LAYOUT */}
<div className="main-layout">

{/* QUESTION PANEL */}
<div className="question-panel">

<h3>Question</h3>

<p className="question-text">{question}</p>

</div>

{/* EDITOR PANEL */}
<div className="editor-panel">

<Editor
height="400px"
defaultLanguage="javascript"
theme="vs-dark"
value={code}
onChange={(value) => setCode(value || "")}
/>

<div className="editor-buttons">

<button className="run-btn" onClick={runCode}>
Run Code
</button>

<button className="submit-btn" onClick={submitCode}>
Submit Code
</button>

</div>

<div className="output-console">

<h3>Output</h3>
<pre>{output}</pre>

</div>

</div>

</div>

{/* RESULTS */}
<div className="results-panel">

<h3>AI Feedback</h3>
<p>{feedback}</p>

<h3>Test Case Results</h3>

{testResults.map((test, index) => (

<div key={index} className="test-case">

<p><b>Input:</b> {test.input}</p>
<p><b>Expected:</b> {test.expected}</p>
<p><b>Your Output:</b> {test.output}</p>

<p>
{test.passed ? "✅ Passed" : "❌ Failed"}
</p>

</div>

))}

</div>

</div>

  );
}

export default Interview;