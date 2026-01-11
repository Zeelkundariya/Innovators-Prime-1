const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

// GET /api/questions?subject=Math&count=10
router.get('/', async (req, res) => {
    try {
        const { subject, count = 10, difficulty } = req.query;

        let query = {};
        if (subject) query.subject = { $regex: new RegExp(`^${subject}$`, 'i') };
        if (difficulty) query.difficulty = difficulty;

        // Get random questions
        const questions = await Question.aggregate([
            { $match: query },
            { $sample: { size: parseInt(count) } }
        ]);

        res.json(questions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/questions (For admin/seeding)
router.post('/', async (req, res) => {
    const question = new Question({
        subject: req.body.subject,
        questionText: req.body.questionText,
        options: req.body.options,
        correctAnswer: req.body.correctAnswer,
        difficulty: req.body.difficulty
    });

    try {
        const newQuestion = await question.save();
        res.status(201).json(newQuestion);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// POST /api/questions/bulk (For bulk seeding)
router.post('/bulk', async (req, res) => {
    try {
        const questions = await Question.insertMany(req.body);
        res.status(201).json(questions);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
