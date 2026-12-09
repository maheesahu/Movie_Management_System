import joi from "joi";
import { GENRE_TYPE } from "../utils/constants/enum.js";

const validateMovieData = joi.object({

    title : joi.string().trim().required().messages({
        "string.base" : "Title must be string",
        "string.empty": "Title cannot be empty",
        "any.required" : "Title must be entered"
    }),

    year : joi.number().integer().min(1000).max(new Date().getFullYear()).required().messages({
        "integer.base" : "Year must be integer",
        "integer.min" : "Year must be  of 4 digits",
        "integer.max" : "Year must be of 4 digits",
        "any.required" : "Year must be entered"
    }),

    description : joi.string().trim().required().messages({
        "string.base" : "Description must be string",
        "any.required" : "Description must be entered"
    }),

    genre : joi.string().valid(...Object.values(GENRE_TYPE)).required().messages({
        "string.base" : "Genre must be string",
        "any.only" : `Genre must be only from ${Object.values(GENRE_TYPE).join(" , ")}`,
        "any.required" : "Genre must be entered"
    }),

    rating : joi.number().min(0).max(10).required().messages({
        "integer.min" : "Rating must be 0 or greater than 0",
        "integer.max" : "Rating must be 10 or smaller than 10",
        "any.required" : "Rating must be entered"
    }),

});

export default validateMovieData;