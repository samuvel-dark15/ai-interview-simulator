import React, { useEffect, useState } from "react";
import API from "../services/api";

function History() {

  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const res = await API.get("/interview/history");
    setInterviews(res.data);
  };

  return (
    <div>
      <h1>Interview History</h1>

      {interviews.map((item, index) => (
        <div key={index}>
          <p>Question: {item.question}</p>
          <p>Score: {item.score}</p>
          <p>Feedback: {item.feedback}</p>
        </div>
      ))}

    </div>
  );
}

export default History;