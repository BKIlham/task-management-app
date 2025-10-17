import Tasks from "../models/TaskModel.js";
import Users from "../models/UserModel.js";

export const getTasks = async (req, res) => {
    try {
        const whereClause = {
            user_id: req.userId
        };

        if (req.query.status) {
            whereClause.status = req.query.status;
        }
        
        const orderDirection = req.query.sortOrder === 'DESC' ? 'DESC' : 'ASC';

        const tasks = await Tasks.findAll({
            where: whereClause,
            order: [
                ['deadline', orderDirection]
            ]
        });

        res.json(tasks);
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Server Error" });
    }
};

export const createTask = async (req, res) => {
    const { title, description, deadline } = req.body;
    try {
        await Tasks.create({
            title: title,
            description: description,
            deadline: deadline,
            user_id: req.userId,
            created_by: req.name
        });
        res.status(201).json(
            {
                msg: "Task Sukses Dibuat"
            }
        );
    } catch (error) {
        console.log(error);
    }
};

export const updateTask = async (req, res) => {
    try {
        const task = await Tasks.findOne({
            where: {
                task_id: req.params.id
            }
        });

        if (!task) return res.status(404).json(
            {
                msg: "Task tidak ditemukan"
            }
        );

        if (task.user_id !== req.userId) return res.status(403).json(
            {
                msg: "Akses ditolak"
            }
        );

        const { title, description, status, deadline } = req.body;
        await Tasks.update({ title, description, status, deadline }, {
            where: {
                task_id: task.task_id
            }
        });
        res.status(200).json(
            {
                msg: "Task Sukses Diperbarui"
            }
        );
    } catch (error) {
        console.log(error);
    }
};

export const deleteTask = async (req, res) => {
    try {
        const task = await Tasks.findOne({
            where: {
                task_id: req.params.id
            }
        });
        
        if (!task) return res.status(404).json(
            {
                msg: "Task tidak ditemukan"
            }
        );

        if (task.user_id !== req.userId) return res.status(403).json(
            {
                msg: "Akses ditolak"
            }
        );

        await Tasks.destroy({
            where: {
                task_id: task.task_id
            }
        });
        res.status(200).json(
            {
                msg: "Task Sukses Dihapus"
            }
        );
    } catch (error) {
        console.log(error.message);
    }
}