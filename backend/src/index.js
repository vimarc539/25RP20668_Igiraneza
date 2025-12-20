const express = require('express');
const cors = require('cors');
require('dotenv').config();
const path = require('path');
const fs = require('fs');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store
let quizData = {
  questions: [],
  submissions: []
};

// Load questions from JSON file
try {
  const questionsPath = path.join(__dirname, '../../data/questions.json');
  quizData.questions = JSON.parse(fs.readFileSync(questionsPath, 'utf8'));
  console.log('Loaded questions from file');
} catch (err) {
  console.error('Error loading questions:', err);
  // Default questions in case file loading fails
  quizData.questions = [
    {
      id: 1,
      question: "What is the capital of France?",
      options: ["London", "Paris", "Berlin", "Madrid"],
      correctAnswer: 1
    },
    {
      id: 2,
      question: "Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Jupiter", "Saturn"],
      correctAnswer: 1
    }
  ];
}

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to 25RP20668-Igiraneza Quiz API' });
});

// Get all questions
app.get('/api/questions', (req, res) => {
  res.json(quizData.questions.map(q => ({
    id: q.id,
    question: q.question,
    options: q.options
  })));
});

// Submit quiz answers
app.post('/api/submit', (req, res) => {
  const { answers } = req.body;
  
  if (!Array.isArray(answers)) {
    return res.status(400).json({ error: 'Answers must be an array' });
  }

  // Calculate score
  let score = 0;
  answers.forEach(answer => {
    const question = quizData.questions.find(q => q.id === answer.questionId);
    if (question && question.correctAnswer === answer.answerIndex) {
      score++;
    }
  });

  // Store submission
  const submission = {
    id: Date.now(),
    timestamp: new Date(),
    score,
    total: quizData.questions.length
  };
  
  quizData.submissions.push(submission);

  res.json({
    score,
    total: quizData.questions.length,
    submissionId: submission.id
  });
});

// Get quiz results
app.get('/api/results/:id', (req, res) => {
  const submission = quizData.submissions.find(s => s.id === parseInt(req.params.id));
  if (!submission) {
    return res.status(404).json({ error: 'Results not found' });
  }
  res.json(submission);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app; // For testing