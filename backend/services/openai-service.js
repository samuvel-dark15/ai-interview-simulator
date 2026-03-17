const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/*
STATIC QUESTION BANK
*/
const questions = [

  {
    id: 1,
    difficulty: "easy",
    question: "Count vowels in a string",
    functionName: "countVowels",
    input: "hello",
    expected: "2"
  },

  {
    id: 2,
    difficulty: "easy",
    question: "Reverse a string",
    functionName: "reverseString",
    input: "hello",
    expected: "olleh"
  },

  {
    id: 3,
    difficulty: "medium",
    question: "Find largest number in array",
    functionName: "findLargest",
    input: "[1,5,2,9,3]",
    expected: "9"
  }

];


/*
GET QUESTION BY INDEX
*/
function generateQuestion(index = null) {

  // if index given
  if (index !== null && questions[index]) {
    return questions[index];
  }

  // otherwise random question
  const randomIndex = Math.floor(Math.random() * questions.length);

  return questions[randomIndex];
}


/*
GET QUESTION BY DIFFICULTY
*/
function getQuestionByDifficulty(level = "easy") {

  const filtered = questions.filter(q => q.difficulty === level);

  if (filtered.length === 0) {
    return generateQuestion();
  }

  const randomIndex = Math.floor(Math.random() * filtered.length);

  return filtered[randomIndex];

}


module.exports = {
  generateQuestion,
  getQuestionByDifficulty,
  questions
};