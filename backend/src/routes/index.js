import express from "express";
import { Register, Login, refreshToken, Logout } from "../controllers/UserController.js";
import { getTasks, createTask, updateTask, deleteTask } from "../controllers/TaskController.js";
import { verifyToken } from "../middleware/VerifyToken.js";

const router = express.Router();

//Auth
router.post("/register", Register);
router.post("/login", Login);
router.get("/token", refreshToken);
router.delete("/logout", Logout);

//Task
router.get("/tasks", verifyToken, getTasks);
router.post("/tasks", verifyToken, createTask);
router.put("/tasks/:id", verifyToken, updateTask);
router.delete("/tasks/:id", verifyToken, deleteTask);

export default router;