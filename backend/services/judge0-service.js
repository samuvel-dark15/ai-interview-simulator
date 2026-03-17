const axios = require("axios");

async function runCode(code) {

  try {

    const response = await axios.post(
      "https://ce.judge0.com/submissions?base64_encoded=false&wait=true",
      {
        source_code: code,
        language_id: 63
      }
    );

    return response.data;

  } catch (error) {

    console.log("Judge0 Error:", error.message);

    return {
      stdout: "",
      stderr: "Code execution failed"
    };

  }

}

module.exports = { runCode };