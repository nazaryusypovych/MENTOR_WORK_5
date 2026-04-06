const Joi = require('joi');
const {boolean} = require("joi");

const validate = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, { abortEarly: false });

        if (error) {
            const errors = error.details.map(detail => detail.message);
            return res.status(400).json({ errors });
        }

        next();
    };
};

const todoCreateSchema = Joi.object({
    text: Joi.string().min(5).max(20).required().label('текст нотатки').messages({
        "string.base": "Пове текст має бути стрінгою",
        "string.min": "Мінімальне значення поля <b>{#label}</b> має {#limit} символів",
        "string.max": "Максимальне значення тексу {#limit} символів"
    })
});

const todoUpdateSchema = Joi.object({
    text: Joi.string().min(5).max(20).required(),
    completed: Joi.boolean().required()
});


module.exports = {validate, todoCreateSchema, todoUpdateSchema}