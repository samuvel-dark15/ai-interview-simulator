import React from "react";

function QuestionPanel({ question }) {

  return (
    <div style={{ padding: "20px", color: "white" }}>

      <h2>Question</h2>

      <p>{question}</p>

      <h3>Example</h3>

      <pre>
Input: "hello"  
Output: "olleh"
      </pre>

      <h3>Constraints</h3>

      <ul>
        <li>1 ≤ string length ≤ 1000</li>
        <li>Use JavaScript</li>
      </ul>

    </div>
  );

}

export default QuestionPanel;