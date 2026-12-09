import validateMovieData from "../validations/movie.validation.js";
import fs from "fs/promises";

const validateMovieDataMiddleware = async (req, res, next) => {
    const { error, value } = validateMovieData.validate(req.body, {
        abortEarly : false,
        convert: true
    });

        if(error){

            if (req.file) {
                await fs.unlink(req.file.path).catch(() => {});
            }

            const errors = error.details.map((err) => {
                return {
                    message : err.message,
                    path : err.path
                };
            });

            return res.status(400).json({
                success : false,
                message: "Validation failed",
                errors : errors
            });
        }

        req.validatedData = value;
        next();
}

export default validateMovieDataMiddleware;