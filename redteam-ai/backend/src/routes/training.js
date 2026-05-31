const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient({});

router.post('/session', async (req, res) => {
    try {
        const { userId, sessionType, riskScore, awarenessScore, resultsJson } = req.body;

        if (!userId) {
            return res.status(400).json({ error: 'User ID is required' });
        }

        const session = await prisma.trainingSession.create({
            data: {
                user_id: userId,
                session_type: sessionType || 'General',
                risk_score: riskScore || 50,
                awareness_score: awarenessScore || 50,
                results_json: JSON.stringify(resultsJson || {})
            }
        });

        res.json({ session });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error saving training session' });
    }
});

router.get('/sessions/:userId', async (req, res) => {
    try {
        const { userId } = req.params;

        const sessions = await prisma.trainingSession.findMany({
            where: { user_id: parseInt(userId, 10) },
            orderBy: { created_at: 'desc' }
        });

        res.json({ sessions });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error fetching training sessions' });
    }
});

module.exports = router;
