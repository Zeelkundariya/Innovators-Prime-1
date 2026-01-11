const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        index: true
    },
    subject: {
        type: String,
        required: true
    },
    score: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    grade: {
        type: String,
        required: true
    },
    certificateType: {
        type: String,
        enum: ['excellence', 'completion', 'skill', 'participation'],
        required: true
    },
    certificateId: {
        type: String,
        required: true,
        unique: true
    },
    date: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Certificate', certificateSchema);
