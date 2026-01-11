const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    subject: {
        type: String,
        required: true,
        trim: true
    },
    questionText: {
        type: String,
        required: true
    },
    options: {
        type: [String],
        required: true,
        validate: [arrayLimit, '{PATH} must have exactly 4 options']
    },
    correctAnswer: {
        type: Number, // Index of the correct option (0-3)
        required: true,
        min: 0,
        max: 3
    },
    difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard'],
        default: 'medium'
    }
}, {
    timestamps: true
});

function arrayLimit(val) {
    return val.length === 4;
}

// Compound index to quickly fetch random questions for a subject
questionSchema.index({ subject: 1, difficulty: 1 });

module.exports = mongoose.model('Question', questionSchema);
