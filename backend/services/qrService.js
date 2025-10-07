import QRCode from 'qrcode';
import { query } from '../database/db.js';
import sharp from 'sharp';

export class QRService {
    static async generateQRCode(data) {
        try {
            const { text, size, color, backgroundColor, includeLogo, logoData } = data;

            console.log('Generating QR code with params:', { text, size, color, backgroundColor, includeLogo: !!includeLogo });

            const qrOptions = {
                errorCorrectionLevel: 'H',
                type: 'image/png',
                quality: 0.9,
                margin: 1,
                color: {
                    dark: color,
                    light: backgroundColor
                },
                width: size,
                height: size
            };

            let qrDataURL = await QRCode.toDataURL(text, qrOptions);

            if (includeLogo && logoData) {
                console.log('Adding logo to QR code...');
                qrDataURL = await this.addLogoToQR(qrDataURL, logoData, size);
            }

            const savedRecord = await this.saveToHistory(text, data);

            console.log('QR code generated successfully');

            return {
                success: true,
                data: qrDataURL,
                historyRecord: savedRecord,
                timestamp: new Date().toISOString()
            };
        } catch (error) {
            console.error('QR generation error:', error);
            throw new Error(`QR generation failed: ${error.message}`);
        }
    }

    static async addLogoToQR(qrDataURL, logoData, qrSize) {
        try {
            const qrBase64 = qrDataURL.split(',')[1];
            const logoBase64 = logoData.split(',')[1];

            const qrBuffer = Buffer.from(qrBase64, 'base64');
            const logoBuffer = Buffer.from(logoBase64, 'base64');

            const logoSize = Math.floor(qrSize * 0.2);
            const logoWithMargin = logoSize + 8;

            console.log(`QR size: ${qrSize}, Logo size: ${logoSize}`);

            const processedLogo = await sharp(logoBuffer)
                .resize(logoSize, logoSize, {
                    fit: 'contain',
                    background: { r: 255, g: 255, b: 255, alpha: 0 }
                })
                .png()
                .toBuffer();

            const logoWithBackground = await sharp({
                create: {
                    width: logoWithMargin,
                    height: logoWithMargin,
                    channels: 4,
                    background: { r: 255, g: 255, b: 255, alpha: 1 }
                }
            })
                .composite([{
                    input: processedLogo,
                    top: 4,
                    left: 4,
                    blend: 'over'
                }])
                .png()
                .toBuffer();

            const x = Math.floor((qrSize - logoWithMargin) / 2);
            const y = Math.floor((qrSize - logoWithMargin) / 2);

            const finalQRBuffer = await sharp(qrBuffer)
                .composite([{
                    input: logoWithBackground,
                    top: y,
                    left: x,
                    blend: 'over'
                }])
                .png()
                .toBuffer();

            const finalQRBase64 = finalQRBuffer.toString('base64');
            return `data:image/png;base64,${finalQRBase64}`;

        } catch (error) {
            console.error('Error adding logo to QR:', error);
            throw new Error(`Failed to add logo to QR code: ${error.message}`);
        }
    }

    static async saveToHistory(text, params) {
        try {
            const cleanParams = { ...params };
            if (cleanParams.logoData) {
                delete cleanParams.logoData;
                cleanParams.includeLogo = true;
            }

            const sql = `
                INSERT INTO qr_history (text, params)
                VALUES ($1, $2)
                    RETURNING id, text, date, params, created_at
            `;
            const result = await query(sql, [text, JSON.stringify(params)]);

            return result.rows[0];
        } catch (error) {
            console.error('Error saving to history:', error);
            return null;
        }
    }

    static async getHistory(limit = 50, offset = 0) {
        try {
            const sql = `
                SELECT id, text, date, params, created_at
                FROM qr_history
                ORDER BY created_at DESC
                    LIMIT $1 OFFSET $2
            `;
            const result = await query(sql, [limit, offset]);

            return result.rows.map(row => ({
                text: row.text,
                date: row.date.toISOString().split('T')[0],
                params: JSON.stringify(row.params)
            }));
        } catch (error) {
            console.error('Error getting history:', error);
            return [];
        }
    }
}