import express from 'express';
import { QRService } from '../services/qrService.js';
import { qrGenerateSchema } from '../validation/qrValidation.js';

const router = express.Router();

router.post('/generate', async (req, res) => {
    try {
        const { error, value } = qrGenerateSchema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                error: error.details[0].message
            });
        }

        const result = await QRService.generateQRCode(value);
        res.json(result);
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

router.get('/history', async (req, res) => {
    try {
        const { limit = 50, offset = 0 } = req.query;
        const history = await QRService.getHistory(parseInt(limit), parseInt(offset));

        res.json({
            success: true,
            data: history
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

router.post('/history', async (req, res) => {
    try {
        const { text, params } = req.body;

        if (!text || !params) {
            return res.status(400).json({
                success: false,
                error: 'Text and params are required'
            });
        }

        const result = await QRService.saveToHistory(text, params);

        res.json({
            success: true,
            message: 'History record added successfully',
            data: result
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

export default router;