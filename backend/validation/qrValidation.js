import Joi from 'joi';

export const qrGenerateSchema = Joi.object({
    text: Joi.string().min(1).max(1000).required(),
    size: Joi.number().min(100).max(1000).default(300),
    color: Joi.string().pattern(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/).default('#000000'),
    backgroundColor: Joi.string().pattern(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/).default('#FFFFFF'),
    includeLogo: Joi.boolean().default(false),
    logoData: Joi.string().optional()
});