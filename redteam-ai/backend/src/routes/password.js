const express = require('express');
const { PrismaClient } = require('@prisma/client');
const crypto = require('crypto');

const router = express.Router();
const prisma = new PrismaClient({});

// Helper to calculate complexity
function calculateStrength(password) {
    let score = 0;
    if (!password) return score;

    if (password.length > 8) score += 20;
    if (password.length >= 12) score += 20;
    if (/[a-z]/.test(password)) score += 10;
    if (/[A-Z]/.test(password)) score += 20;
    if (/\d/.test(password)) score += 15;
    if (/[^A-Za-z0-9]/.test(password)) score += 15;

    return Math.min(score, 100);
}

// Helper to simulate crack time (simplified)
function estimateCrackTime(score) {
    if (score < 30) return 'Instantly';
    if (score < 50) return 'Few seconds to minutes';
    if (score < 70) return 'Hours to days';
    if (score < 90) return 'Years';
    return 'Centuries';
}

router.post('/analyze', async (req, res) => {
    try {
        const { password, userId } = req.body;

        if (!password) {
            return res.status(400).json({ error: 'Password is required' });
        }

        const password_hash = crypto.createHash('sha256').update(password).digest('hex');
        const strength_score = calculateStrength(password);
        const estimated_crack_time = estimateCrackTime(strength_score);

        // In a real app, we would query the AI model here for vulnerabilities/feedback.
        // For now, we mock AI feedback.
        const vulnerabilities = [];
        if (password.length < 8) vulnerabilities.push("Too short. Use at least 8 characters.");
        if (!/[^A-Za-z0-9]/.test(password)) vulnerabilities.push("Lacks special characters.");
        if (!/\d/.test(password)) vulnerabilities.push("Lacks numbers.");

        let ai_feedback = "Your password is quite predictable. Add some special characters and make it a phrase.";
        if (strength_score > 80) ai_feedback = "Strong password! It would take a very long time to brute force.";

        const vulnerabilities_json = JSON.stringify({ items: vulnerabilities, ai_feedback });

        if (userId) {
            await prisma.passwordAnalysis.create({
                data: {
                    user_id: userId,
                    password_hash,
                    strength_score,
                    estimated_crack_time,
                    vulnerabilities_json
                }
            });
        }

        res.json({
            strength_score,
            estimated_crack_time,
            vulnerabilities,
            ai_feedback
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error analyzing password' });
    }
});

module.exports = router;
