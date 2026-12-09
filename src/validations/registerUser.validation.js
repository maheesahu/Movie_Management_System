import Joi from "joi";

const registerValidateUser = Joi.object({

    name: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required()
        .messages({
            "string.base": "Name must be a string",
            "string.min": "Name must contain at least 2 characters",
            "string.max": "Name cannot exceed 50 characters",
            "any.required": "Name must be entered"
        }),

    username: Joi.string()
        .trim()
        .min(3)
        .max(30)
        .pattern(/^[a-zA-Z0-9._]+$/)
        .required()
        .messages({
            "string.base": "Username must be a string",
            "string.min": "Username must contain at least 3 characters",
            "string.max": "Username cannot exceed 30 characters",
            "string.pattern.base": "Username can contain only letters, numbers, dots and underscores",
            "any.required": "Username must be entered"
        }),

    email: Joi.string()
        .trim()
        .email()
        .max(254)
        .required()
        .messages({
            "string.email": "Please enter a valid email address",
            "string.max": "Email cannot exceed 254 characters",
            "any.required": "Email must be entered"
        }),

    password: Joi.string()
        .min(8)
        .max(128)
        .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/)
        .required()
        .messages({
            "string.min": "Password must contain at least 8 characters",
            "string.max": "Password cannot exceed 128 characters",
            "string.pattern.base": "Password must include an uppercase letter, lowercase letter, number and allowed special character (@$!%*?&)",
            "any.required": "Password must be entered"
        }),

    confirmPassword: Joi.string()
        .valid(Joi.ref("password"))
        .required()
        .messages({
            "any.only": "Passwords must match",
            "any.required": "Confirm password is required"
        })

});

export default registerValidateUser;
