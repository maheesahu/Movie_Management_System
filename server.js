import "dotenv/config";
import connectDB from "./src/config/db.js";
import app from "./src/app.js";

const PORT = process.env.PORT || 5000;

const openServer = async () => {

    try{

        await connectDB();

        app.listen(PORT, "0.0.0.0",() => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {

        console.log("Error : ", error.message);

        process.exit(1);

    }

};

openServer();