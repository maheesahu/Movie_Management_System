const errorMiddleware = (err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    let status = err.status || err.statusCode || 500;

    res.status(status).json({
        success : false,
        message : err.message || "Internal Server Error"
    });

};

export default errorMiddleware;