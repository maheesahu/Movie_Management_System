import Joi from "joi";

const loginUserValidate = Joi.object({

    email : Joi.string().email().trim().required().messages({
        "any.required" : "Email must be entered"
    }),

    password : Joi.string().pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/).required().messages({
        "string.pattern" : "Password must include one capital letter, one small letter, one numeric value and one special charcater with minimum 8 letters",
        "any.required" : "Password must be entered"
    }),

});

export default loginUserValidate;