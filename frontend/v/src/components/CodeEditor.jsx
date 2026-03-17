import React from "react";
import Editor from "@monaco-editor/react";

function CodeEditor({ code, setCode }) {

  return (

    <Editor
      height="100%"
      defaultLanguage="javascript"
      theme="vs-dark"
      value={code}
      onChange={(value) => setCode(value)}
    />

  );

}

export default CodeEditor;