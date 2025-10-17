import React, { useContext, useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import AddTask from '../components/AddTask';
import EditTask from '../components/EditTask';
import { AuthContext } from '../context/AuthContext';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const { name, axiosJWT } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [msg, setMsg] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [filterStatus, setFilterStatus] = useState('');
    const [sortOrder, setSortOrder] = useState('ASC');

    useEffect(() => {
        getTasks();
    }, [filterStatus, sortOrder]);

    const getTasks = async () => {
        setMsg("Memuat tugas...");
        try {
            const params = new URLSearchParams();
            if (filterStatus) {
                params.append('status', filterStatus);
            }
            if (sortOrder) {
                params.append('sortOrder', sortOrder);
            }
            
            const response = await axiosJWT.get(`http://localhost:5000/tasks?${params.toString()}`);
            setTasks(response.data);
            setMsg('');
        } catch (error) {
            console.error("Gagal mengambil tugas:", error);
            setMsg("Gagal memuat tugas. Coba refresh halaman.");
        }
    }

    const handleTaskAdded = () => {
        setIsModalOpen(false);
        getTasks();
    }

    const handleDelete = async (taskId) => {
        if (window.confirm("Apakah Anda yakin ingin menghapus tugas ini?")) {
            const promise = axiosJWT.delete(`http://localhost:5000/tasks/${taskId}`);

            toast.promise(promise, {
                loading: 'Menghapus...',
                success: () => {
                    getTasks();
                    return 'Tugas berhasil dihapus!';
                },
                error: 'Gagal menghapus tugas.',
            });
        }
    }

    const handleEdit = (task) => {
        setSelectedTask(task);
        setIsEditModalOpen(true);
    }

    const handleTaskUpdated = () => {
        setIsEditModalOpen(false);
        getTasks();
    }

    return (
        <div className="bg-gray-100 min-h-screen">
            <Navbar name={name} />
            <main className="container mx-auto mt-8 px-6 pb-8">
                <h1 className="text-3xl font-bold text-text-dark">Selamat Datang, {name}!</h1>
                <p className="text-gray-600 mt-2">Ini adalah daftar tugas Anda.</p>
                
                <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
                        <h2 className="text-2xl font-bold text-text-dark">Daftar Tugas</h2>
                        
                        <div className="flex items-center gap-4">
                            <div>
                                <label className="text-sm font-medium text-gray-700 mr-2">Urutkan:</label>
                                <select 
                                    value={sortOrder}
                                    onChange={(e) => setSortOrder(e.target.value)}
                                    className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                                >
                                    <option value="ASC">Deadline Terdekat</option>
                                    <option value="DESC">Deadline Terjauh</option>
                                </select>
                            </div>
                            <div>
                                <select 
                                    value={filterStatus}
                                    onChange={(e) => setFilterStatus(e.target.value)}
                                    className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                                >
                                    <option value="">Semua Status</option>
                                    <option value="To Do">To Do</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Done">Done</option>
                                </select>
                            </div>
                            <button 
                                onClick={() => setIsModalOpen(true)}
                                className="bg-primary hover:bg-yellow-300 text-text-dark font-bold py-2 px-4 rounded-md flex items-center space-x-2 transition"
                            >
                                <FaPlus />
                                <span className="hidden md:inline">Tambah Tugas</span>
                            </button>
                        </div>
                    </div>
                    
                    {msg && <p className="text-center text-gray-500">{msg}</p>}
                    
                    {tasks.length > 0 ? (
                        <ul className="space-y-4">
                            {tasks.map(task => (
                                <li key={task.task_id} className="p-4 border rounded-lg shadow-sm bg-gray-50 hover:bg-gray-100 transition">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-lg text-text-dark">{task.title}</h3>
                                            <p className="text-gray-700 mt-1">{task.description}</p>
                                        </div>
                                        <div className="flex space-x-2 flex-shrink-0 ml-4">
                                            <button 
                                                onClick={() => handleEdit(task)}
                                                className="text-blue-500 hover:text-blue-700"
                                            >
                                                <FaEdit />
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(task.task_id)} 
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="mt-2 flex justify-between items-center text-sm text-gray-500">
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                            task.status === 'Done' ? 'bg-green-100 text-green-800' :
                                            task.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-red-100 text-red-800'
                                        }`}>
                                            {task.status}
                                        </span>
                                        <span className="font-medium">
                                            Deadline: {new Date(task.deadline).toLocaleDateString("id-ID", { day: '2-digit', month: 'long', year: 'numeric' })}
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        !msg && <p className="text-center text-gray-500 py-4">Anda belum memiliki tugas.</p>
                    )}
                </div>
            </main>

            <AddTask 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onTaskAdded={handleTaskAdded}
            />
            <EditTask 
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                onTaskUpdated={handleTaskUpdated}
                task={selectedTask}
            />
        </div>
    )
}

export default Dashboard;