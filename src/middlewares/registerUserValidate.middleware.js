import registerValidateUser from "../validations/registerUser.validation.js";

const registerUserValidateMiddleware = (req, res, next) => {

    const { error, value } = registerValidateUser.validate(req.body, {
        abortEarly : false
    });

    if(error){

        const errors = error.details.map((err) => {
                return {
                    message : err.message,
                    path : err.path
                };
            });

            return res.status(400).json({
                success : false,
                error : errors
            });

    }

    req.validatedData = value;

    next();

};

export default registerUserValidateMiddleware;