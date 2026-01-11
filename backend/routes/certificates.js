const express = require('express');
const router = express.Router();
const Certificate = require('../models/Certificate');

// POST /api/certificates
router.post('/', async (req, res) => {
    // Generate a unique certificate ID if not provided
    const certificateId = req.body.certificateId || `CERT-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const certificate = new Certificate({
        userId: req.body.userId || 'guest', // Allow guest for now if no auth
        subject: req.body.subject,
        score: req.body.score,
        grade: req.body.grade,
        certificateType: req.body.certificateType,
        certificateId: certificateId
    });

    try {
        const newCertificate = await certificate.save();
        res.status(201).json(newCertificate);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET /api/certificates/:userId
router.get('/:userId', async (req, res) => {
    try {
        const certificates = await Certificate.find({ userId: req.params.userId }).sort({ date: -1 });
        res.json(certificates);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/certificates/verify/:certificateId
router.get('/verify/:certificateId', async (req, res) => {
    try {
        const certificate = await Certificate.findOne({ certificateId: req.params.certificateId });
        if (!certificate) return res.status(404).json({ message: 'Certificate not found' });
        res.json(certificate);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE /api/certificates/:certificateId
router.delete('/:certificateId', async (req, res) => {
    try {
        const deletedCertificate = await Certificate.findOneAndDelete({ certificateId: req.params.certificateId });
        if (!deletedCertificate) return res.status(404).json({ message: 'Certificate not found' });
        res.json({ message: 'Certificate deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
