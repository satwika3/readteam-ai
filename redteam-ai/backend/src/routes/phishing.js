const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient({});

// Scenarios mock DB (In real app, we'd use AI to generate or DB to store)
const scenarios = {
    corporate: {
        subject: "URGENT: Mandatory Security Update",
        sender: "IT-Support <admin@compnay-it.com>",
        body: "Please click the link below to update your security settings before end of day, otherwise your account will be locked.\n\nhttp://secure-login-portal-update.com",
        redFlags: ["Mispelled domain in sender", "Urgency/Threat", "Suspicious link"]
    },
    banking: {
        subject: "Account Alert: Unusual Login Attempt",
        sender: "Bank Security <alerts@chase-support-team.com>",
        body: "We detected a login from a new device. If this wasn't you, click here to secure your account: http://chase.secure-auth-check.com",
        redFlags: ["Fake support domain", "Generic greeting", "Suspicious link"]
    }
};

router.post('/generate', async (req, res) => {
    try {
        const { scenarioType } = req.body;

        // Fallback to corporate if unselected
        const selectedScenario = scenarios[scenarioType] || scenarios.corporate;

        res.json({
            scenario: scenarioType,
            email: selectedScenario,
            ai_explanation: "This email contains several red flags. First, the sender's domain is slightly misspelled. Second, it creates a false sense of urgency. Third, the link does not go to the official company portal."
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error generating phishing scenario' });
    }
});

router.post('/evaluate', async (req, res) => {
    try {
        const { scenarioType, identifiedFlags, userId } = req.body;

        // Evaluate if the user caught the red flags
        const actualFlags = scenarios[scenarioType]?.redFlags || [];
        const score = Math.round((identifiedFlags.length / actualFlags.length) * 100);

        // Save campaign results
        if (userId) {
            await prisma.phishingCampaign.create({
                data: {
                    campaign_name: scenarioType + ' test',
                    scenario: scenarioType,
                    difficulty: 'Medium',
                    detection_rate: score,
                    red_flags: JSON.stringify(identifiedFlags)
                }
            });
        }

        res.json({ score, actualFlags });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error evaluating phishing response' });
    }
});

// Mock Endpoints for AI Model Training visualization
router.post('/train', async (req, res) => {
    try {
        const { sampleId, trueLabel } = req.body;
        // In a real application, this would trigger an asynchronous training job or DB update
        // We'll return mock data representing the updated accuracy and loss
        const mockAccuracy = 85 + (Math.random() * 10 - 5);
        const mockLoss = 0.5 - (Math.random() * 0.2);

        res.json({
            status: "success",
            message: "Sample processed for training",
            metrics: {
                accuracy: mockAccuracy.toFixed(2),
                loss: mockLoss.toFixed(4)
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error processing training sample' });
    }
});

router.get('/model-status', async (req, res) => {
    try {
        // Return latest mock training metrics
        res.json({
            currentEpoch: 42,
            accuracy: 94.5,
            loss: 0.1245,
            featureWeights: {
                "Suspicious Domain": 0.85,
                "Urgent Language": 0.72,
                "Attachment Count": 0.45,
                "Known Contact": -0.60
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error fetching model status' });
    }
});

module.exports = router;
