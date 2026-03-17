import React from "react";

function OutputConsole({ output }) {

  return (

    <div style={{
      background: "#000",
      color: "lime",
      padding: "10px",
      height: "150px"
    }}>

      <h4>Output</h4>

      <pre>{output}</pre>

    </div>

  );

}

export default OutputConsole;