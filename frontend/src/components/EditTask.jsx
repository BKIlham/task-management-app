import React, { useState, useEffect, useContext } from 'react';
import toast from 'react-hot-toast';
import { FaTimes } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';

const EditTask = ({ isOpen, onClose, onTaskUpdated, task }) => {
    const { axiosJWT } = useContext(AuthContext);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [deadline, setDeadline] = useState('');
    const [status, setStatus] = useState('To Do');

    useEffect(() => {
        if (task) {
            setTitle(task.title);
            setDescription(task.description);
            setDeadline(new Date(task.deadline).toISOString().split('T')[0]);
            setStatus(task.status);
        }
    }, [task]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const promise = axiosJWT.put(`http://localhost:5000/tasks/${task.task_id}`, {
            title,
            description,
            deadline,
            status
        });

        toast.promise(promise, {
            loading: 'Memperbarui...',
            success: () => {
                onTaskUpdated();
                return 'Tugas berhasil diperbarui!';
            },
            error: 'Gagal memperbarui tugas.',
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-background bg-opacity-70 flex items-center justify-center p-4 z-50">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
                    <FaTimes size={20} />
                </button>
                <h2 className="text-2xl font-bold mb-6 text-text-dark">Edit Tugas</h2>
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-1">Judul Tugas</label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-1">Deskripsi</label>
                        <textarea
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            rows="3"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        ></textarea>
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 font-medium mb-1">Deadline</label>
                        <input
                            type="date"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            value={deadline}
                            onChange={(e) => setDeadline(e.target.value)}
                            required
                        />
                    </div>
                    
                    <div className="mb-6">
                        <label className="block text-gray-700 font-medium mb-1">Status</label>
                        <select
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="To Do">To Do</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Done">Done</option>
                        </select>
                    </div>

                    <button type="submit" className="w-full bg-background hover:bg-gray-800 text-text-light font-bold py-3 px-4 rounded-md transition duration-300">
                        Simpan Perubahan
                    </button>
                </form>
            </div>
        </div>
    )
}

export default EditTask;