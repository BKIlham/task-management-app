import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import db from "./config/Database.js";
import router from "./routes/index.js";

import Users from "./models/UserModel.js";
import Tasks from "./models/TaskModel.js";

// Relasi
Users.hasMany(Tasks, { foreignKey: 'user_id' });
Tasks.belongsTo(Users, { foreignKey: 'user_id' });

dotenv.config();

const app = express();

try {
    await db.authenticate();
    console.log("Database Connected...");
    await db.sync();
} catch (error) {
    console.error("Connection error: ", error);
}

app.use(cors({
    credentials: true,
    origin: "http://localhost:3000"
}));

app.use(cookieParser());

app.use(express.json());

app.use(router);

app.get('/', (req, res) => {
    res.send("API is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running at port ${PORT}`));