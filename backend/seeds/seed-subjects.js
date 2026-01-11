const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Question = require('../models/Question');

dotenv.config();

const subjects = [
    'HTML', 'CSS', 'React', 'Python',
    'Data Structure', 'C Language', 'JavaScript', 'Algorithms'
];

const sampleQuestions = subjects.flatMap(subject => [
    {
        subject: subject,
        questionText: `What is a key feature of ${subject}?`,
        options: [
            'It is a database',
            'It is a styling language',
            `It is related to ${subject} development`,
            'None of the above'
        ],
        correctAnswer: 2,
        difficulty: 'easy'
    },
    {
        subject: subject,
        questionText: `Advanced question about ${subject}?`,
        options: [
            'Option A',
            'Option B',
            'Option C',
            'Option D'
        ],
        correctAnswer: 0,
        difficulty: 'medium'
    }
]);

mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(async () => {
        console.log('Connected to MongoDB for seeding...');

        // Clear existing questions to avoid duplicates
        await Question.deleteMany({});
        console.log('Cleared existing questions.');

        await Question.insertMany(sampleQuestions);
        console.log(`Successfully seeded questions for: ${subjects.join(', ')}`);

        mongoose.connection.close();
    })
    .catch(err => {
        console.error('Error seeding database:', err);
        process.exit(1);
    });
