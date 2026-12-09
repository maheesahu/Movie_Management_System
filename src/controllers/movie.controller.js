import mongoose from "mongoose";
import Movie from "../models/movie.model.js";
import { filtering } from "../services/filter.service.js";

export const addMovie = async (req, res, next) => {

    try{

        const { title, year, description, genre, rating } = req.validatedData;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Movie image is required"
            });
        }
        
        const image = req.file.filename;
        
        const movieInfo = await Movie.create({ title, year, description, genre, rating, image});

        res.status(201).json({
            success : true,
            message : "Movie Added Successfully",
            movie : movieInfo
        });

    } catch (err){
        
        const error = new Error("Server Error");
        res.statusCode = 500;

        next(error);

    }

};

export const readAllMovies = async (req, res, next) => {

    try{

        const { search, year, genre, page, limit } = req.query;

        const filterMovies = await filtering({ search, year, genre, page, limit });

        res.status(200).json({
            success : true,
            filterMovies
        });

    } catch (err){

        next(err);

    }

};

export const readMovieById = async (req, res, next) => {

    try{

        const { id } = req.params;

        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({
                success : false,
                message : "Invalid Movie ID"
            });
        }

        const readMovieData = await Movie.findById(id);

        if(!readMovieData){
            return res.status(404).json({
                success : false,
                message : "Movie Not Found"
            });
        }

        res.status(200).json({
            success : true,
            message : "Movie Successfully Fetched",
            movie : readMovieData
        });

    } catch (error){

        const err = new Error("Server Error");
        res.statusCode = 500;

        next(err);

    }

};

export const updateMovieAllData = async (req, res, next) => {

    try{

        const { id } = req.params;

        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({
                success : false,
                message : "Invalid Movie ID"
            });
        }

        const image = req.file?.filename;

        const updateData = {
            ...req.validatedData
        };

        if (image !== undefined) {
            updateData.image = image;
        }
        
        const updatedMovie = await Movie.findByIdAndUpdate(
            id,
            { $set : updateData }, 
            {
                    new : true,
                    runValidators : true
        });

        if(!updatedMovie){
            return res.status(404).json({
                success : false,
                message : "Movie not Found"
            });
        }

        res.status(200).json({
            success : true,
            message : "Movie Updated Successfully",
            updatedMovie : updatedMovie
        });

    } catch (error) {

        const err = new Error("Server Error");
        res.statusCode = 500;

        next(err);
    }

};

export const deleteMovie = async (req, res, next) => {

    try{

        const { id } = req.params;

        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({
                success : false,
                message : "Invalid movie ID"
            });
        }

        const deletedMovie = await Movie.findByIdAndDelete(id);

        
        if(!deletedMovie){
            
            return res.status(404).json({
                success : false,
                message : "Movie not found"
            });
            
        }
        
        res.status(200).json({
            success : true,
            message : "Movie deleted successfully",
            deletedMovie : deletedMovie
        });

    } catch (error){

        const err = new Error("Server Error");
        res.statusCode = 500;

        next(err);

    }

};