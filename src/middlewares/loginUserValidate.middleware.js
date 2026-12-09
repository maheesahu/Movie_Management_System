
import loginUserValidate from "../validations/loginUser.validation.js";

const loginUserValidateMiddleware = (req, res, next) => {

    const { error, value } = loginUserValidate.validate(req.body, {
        abortEarly: false,
        stripUnknown: true
    });

    if (error) {
        const errors = error.details.map((err) => ({
            message: err.message,
            path: err.path
        }));

        return res.status(400).json({
            success: false,
            errors
        });
    }

    req.validatedData = value;

    next();
};

export default loginUserValidateMiddleware;
