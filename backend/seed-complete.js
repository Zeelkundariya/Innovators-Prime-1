const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Question = require('./models/Question');

dotenv.config();

const subjects = [
    'HTML', 'CSS', 'React', 'Python',
    'Data Structure', 'C Language', 'JavaScript', 'Algorithms'
];

// Content templates to make questions look somewhat realistic
const topics = {
    'HTML': ['Tags', 'Attributes', 'DOM', 'Semantic Elements', 'Forms'],
    'CSS': ['Selectors', 'Box Model', 'Flexbox', 'Grid', 'Animations'],
    'React': ['Components', 'Hooks', 'State', 'Props', 'Lifecycle'],
    'Python': ['Lists', 'Dictionaries', 'Functions', 'Classes', 'Modules'],
    'Data Structure': ['Arrays', 'Linked Lists', 'Trees', 'Graphs', 'Stacks'],
    'C Language': ['Pointers', 'Memory Management', 'Structs', 'Syntax', 'Macros'],
    'JavaScript': ['ES6', 'Promises', 'Closures', 'Event Loop', 'DOM'],
    'Algorithms': ['Sorting', 'Searching', 'Recursion', 'Dynamic Programming', 'Complexity']
};

const generateQuestion = (subject, index) => {
    const topicList = topics[subject] || ['General'];
    const topic = topicList[index % topicList.length];

    return {
        subject: subject,
        questionText: `Question ${index + 1}: What is a key concept regarding ${topic} in ${subject}?`,
        options: [
            `This is option A for question ${index + 1}`,
            `This is option B for question ${index + 1}`,
            `Correct answer related to ${topic}`,
            `This is option D for question ${index + 1}`
        ],
        correctAnswer: 2, // Always making 3rd option correct for this bulk generation
        difficulty: index % 3 === 0 ? 'hard' : (index % 3 === 1 ? 'medium' : 'easy')
    };
};

mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(async () => {
        console.log('Connected to MongoDB for bulk seeding...');

        // Clear existing questions
        await Question.deleteMany({});
        console.log('Cleared existing questions.');

        let totalQuestions = 0;

        for (const subject of subjects) {
            const questions = [];
            for (let i = 0; i < 50; i++) {
                questions.push(generateQuestion(subject, i));
            }

            await Question.insertMany(questions);
            console.log(`\u2705 Added 50 questions for ${subject}`);
            totalQuestions += 50;
        }

        console.log(`\n\u2728 Successfully seeded total ${totalQuestions} questions!`);

        // Verify counts
        console.log('\nVerifying counts per subject:');
        for (const subject of subjects) {
            const count = await Question.countDocuments({ subject });
            console.log(`${subject}: ${count}`);
        }

        mongoose.connection.close();
    })
    .catch(err => {
        console.error('Error seeding database:', err);
        process.exit(1);
    });
