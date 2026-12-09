import express from "express";
import { addMovie, readAllMovies, deleteMovie, updateMovieAllData, readMovieById } from "../controllers/movie.controller.js"
import validateMovieDataMiddleware from "../middlewares/movieValidate.middleware.js";
import validateUpdateMovieDataMiddleware from "../middlewares/movieUpdateValidate.middleware.js";
import upload from "../middlewares/movieUploads.middleware.js";

const router = express.Router();

router.post("/movie", upload.single('image'), validateMovieDataMiddleware, addMovie);

router.get("/movie", readAllMovies);

router.get("/movie/:id", readMovieById);

router.put("/movie/:id", upload.single('image'), validateMovieDataMiddleware, updateMovieAllData);

router.patch("/movie/:id", upload.single('image'), validateUpdateMovieDataMiddleware, updateMovieAllData);

router.delete("/movie/:id", deleteMovie);

export default router;