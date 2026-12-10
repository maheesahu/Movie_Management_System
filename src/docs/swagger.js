
import swaggerJSDoc from "swagger-jsdoc";
import "dotenv/config";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { parse } from "yaml";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const port = Number(process.env.PORT) || 5000;

const schemaDoc = parse(
    fs.readFileSync(path.join(__dirname, "schema.yaml"), "utf8")
);

const pathDoc = parse(
    fs.readFileSync(path.join(__dirname, "path.yaml"), "utf8")
);

const options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "Movie Management System",
            version: "1.0.0",
            description: "Movie Management API"
        },

        servers: [
            {
                url: "https://movie-management-system-ms8d.onrender.com",
                description: "Render Server"
            },
            {
                url: `http://localhost:${port}`,
                description: "Local Development Server"
            }
],

        ...schemaDoc,
        ...pathDoc,

    },

    apis: []
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
