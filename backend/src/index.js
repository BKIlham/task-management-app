import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import db from "./config/Database.js";
import Users from "./models/UserModel.js";
import Tasks from "./models/TaskModel.js";

dotenv.config();

const app = express();

try {
    await db.authenticate();
    console.log("Database Connected...");
    await db.sync();
} catch (error) {
    console.error("Connection error: ", error);
}

app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {
    res.send("API is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running at port ${PORT}`));