const express = require("express");
const router = express.Router();

const Interview = require("../models/interview");
const { generateQuestion } = require("../services/openai-service");
const { runCode } = require("../services/judge0-service");

/*
START INTERVIEW
*/
router.post("/start", async (req, res) => {
  try {
    const { difficulty } = req.body;

const question = await generateQuestion(difficulty);

    res.json({
      question
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate question" });
  }
});


/*
RUN CODE (ONLY EXECUTE)
*/
router.post("/run", async (req, res) => {

  try {

    const { code } = req.body;

    const result = await runCode(code);

    const output = result.stdout ? result.stdout.toString().trim() : "";

    res.json({
      output
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Code execution failed" });
  }

});


/*
SUBMIT CODE + CHECK ANSWER
*/
router.post("/feedback", async (req, res) => {

  try {

    const { code } = req.body;

    /*
    MULTIPLE TEST CASES
    */
    const testCases = [
      { input: "hello", expected: "2" },
      { input: "world", expected: "1" },
      { input: "javascript", expected: "3" },
      { input: "aeiou", expected: "5" }
    ];

    let passed = 0;
    let results = [];

    /*
    RUN EACH TEST CASE
    */
    for (let test of testCases) {

      const executionCode = `
${code}

console.log(countVowels("${test.input}"));
`;

      const result = await runCode(executionCode);

      let userOutput = result.stdout || "";

      userOutput = userOutput
        .toString()
        .trim()
        .split("\n")
        .pop()
        .trim();

      const isCorrect = userOutput === test.expected;

      if (isCorrect) passed++;

      results.push({
        input: test.input,
        expected: test.expected,
        output: userOutput,
        passed: isCorrect
      });

    }

    /*
    LOGICAL SCORE CALCULATION
    */
    const score = Math.round((passed / testCases.length) * 100);

    /*
    FEEDBACK BASED ON SCORE
    */
    let feedback;

    if (score === 100) {
      feedback = "Excellent! All test cases passed ✅";
    }
    else if (score >= 60) {
      feedback = "Good attempt 👍 but some test cases failed.";
    }
    else if (score >= 30) {
      feedback = "Partial solution ⚠️ check edge cases.";
    }
    else {
      feedback = "Incorrect solution ❌ please review logic.";
    }

    /*
    SAVE RESULT IN DATABASE
    */
    const interview = new Interview({
      question: "Count vowels in a string",
      code,
      feedback,
      score
    });

    await interview.save();

    res.json({
      feedback,
      score,
      passed,
      total: testCases.length,
      results
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Evaluation failed"
    });

  }

});

router.get("/history", async (req, res) => {
  try {
    const interviews = await Interview.find().sort({ createdAt: -1 });
    res.json(interviews);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch history" });
  }
});

module.exports = router;