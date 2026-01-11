const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Fetch questions from the API
 * @param {string} subject - The subject to fetch questions for
 * @param {number} count - Number of questions to fetch (default: 10)
 * @param {string} difficulty - Difficulty level (default: 'medium')
 * @returns {Promise<Array>} - Array of question objects
 */
async function fetchQuestions(subject, count = 10, difficulty = '') {
    try {
        console.log(`Fetching questions for subject: ${subject}`);
        const response = await fetch(`${API_BASE_URL}/questions?subject=${encodeURIComponent(subject)}&count=${count}&difficulty=${difficulty}`);
        if (!response.ok) {
            console.error(`API Error: ${response.status} ${response.statusText}`);
            throw new Error(`API Error: ${response.statusText}`);
        }
        const data = await response.json();
        console.log(`Fetched ${data.length} questions for ${subject}`);

        // Map backend format to frontend format
        return data.map(q => ({
            question: q.questionText,
            options: q.options,
            correct: q.correctAnswer,
            explanation: q.explanation || "No explanation available",
            difficulty: q.difficulty,
            subject: q.subject
        }));
    } catch (error) {
        console.error(`Failed to fetch questions for ${subject}:`, error);
        return [];
    }
}

/**
 * Save certificate to the API
 * @param {Object} certificateData - Certificate data to save
 * @returns {Promise<Object>} - Saved certificate object
 */
async function saveCertificate(certificateData) {
    try {
        // Map frontend format to backend format
        const payload = {
            userId: certificateData.user || 'guest',
            subject: certificateData.subject,
            score: certificateData.score,
            grade: certificateData.grade,
            certificateType: certificateData.type || 'participation',
            certificateId: certificateData.certificateId,
            date: certificateData.date
        };

        const response = await fetch(`${API_BASE_URL}/certificates`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Failed to save certificate:', error);
        return null;
    }
}

/**
 * Delete certificate from the API
 * @param {string} certificateId - ID of certificate to delete
 * @returns {Promise<boolean>} - Success status
 */
async function deleteCertificate(certificateId) {
    try {
        const response = await fetch(`${API_BASE_URL}/certificates/${certificateId}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }
        return true;
    } catch (error) {
        console.error('Failed to delete certificate:', error);
        return false;
    }
}
