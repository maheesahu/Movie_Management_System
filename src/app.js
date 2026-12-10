import express from "express";
import cookieParser from "cookie-parser";
import movieRoute from "./routes/movie.route.js"
import errorMiddleware from "./middlewares/error.middleware.js";
import userRoute from "./routes/user.route.js"
import swagerUI from "swagger-ui-express";
import swaggerSpec from "./docs/swagger.js";
import cors from "cors";

const app = express();

app.use(express.cors());
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
    res.send("Backend is running successfully!");
});

app.use("/api-docs", swagerUI.serve, swagerUI.setup(swaggerSpec));

app.use("/api", movieRoute);

app.use("/api/user", userRoute);

app.use(errorMiddleware);

export default app;