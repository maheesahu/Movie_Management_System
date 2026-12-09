import Movie from "../models/movie.model.js";

export const filtering = async (filters) => {

        const { search, year, genre, page, limit } = filters;

        const currentPage = page === undefined ? 1 : Number(page);
        const pageLimit = limit === undefined ? 10 : Number(limit);

        if( !Number.isInteger(currentPage) ||
            currentPage < 1 ||
            !Number.isInteger(pageLimit) ||
            pageLimit < 1 ||
            pageLimit > 100)
        {
                throw new Error("Invalid Input");
        }

        const skip = (currentPage - 1) * pageLimit;

        const filter = {};

        if(search && search.trim()){
            const escapedSearch = search.trim().replace(
                /[.*+?^${}()|[\]\\]/g,
                '\\$&'
            );

            filter.title = {
                $regex : escapedSearch,
                $options : 'i'
            }
        }
        
        if(genre){
            filter.genre = {
                $regex : genre,
                $options : 'i'
            }
        }

        if(year !== undefined){
            const movieYear = Number(year);

            if (!Number.isInteger(movieYear)) {
                throw new Error("Invalid Year");
            }

            filter.year = movieYear;
        }

        const filterMovies = await Movie.find(filter).skip(skip).limit(pageLimit);

        return filterMovies;

};