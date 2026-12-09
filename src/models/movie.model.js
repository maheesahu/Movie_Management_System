import mongoose from "mongoose";
import { GENRE_TYPE } from "../utils/constants/enum.js";

const currentYear = new Date().getFullYear();

const movieSchema = new mongoose.Schema({

    title : {
        type : String,
        required : true,
        trim : true
    },

    year : {
        type : Number,
        min : 1000,
        max : currentYear,
        required : true,
    },

    description : {
        type : String,
        required : true,
        trim : true
    },

    genre : {
        type : String,
        required : true,
        trim : true,
        enum : Object.values(GENRE_TYPE)
    },

    rating : {
        type : Number,
        required : true,
        min : 0,
        max : 10
    },

    image : {
        type : String,
        required : true
    }

}, {

    timestamps : true

});

movieSchema.statics.GENRE = GENRE_TYPE;

movieSchema.index({ title: 1 });
movieSchema.index({ year : 1 });
movieSchema.index({ genre: 1 });

const Movie = mongoose.model("movie" ,movieSchema);

export default Movie;