import React, { useContext, useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
    const { name, axiosJWT, token } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [msg, setMsg] = useState('');

    useEffect(() => {
        if(token){
            getTasks();
        }
    }, [token]);

    const getTasks = async () => {
        setMsg("Memuat tugas...");
        try {
            const response = await axiosJWT.get('http://localhost:5000/tasks');
            setTasks(response.data);
            setMsg('');
        } catch (error) {
            console.error("Gagal mengambil tugas:", error);
            setMsg("Gagal memuat tugas. Coba refresh halaman.");
        }
    }

    return (
        <div className="bg-gray-100 min-h-screen">
            <Navbar name={name} /> 
            <main className="container mx-auto mt-8 px-6 pb-8">
                <h1 className="text-3xl font-bold text-text-dark">Selamat Datang, {name}!</h1>
                <p className="text-gray-600 mt-2">Ini adalah daftar tugas Anda.</p>
                
                <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-2xl font-bold mb-4 text-text-dark">Daftar Tugas</h2>
                    
                    {msg && <p className="text-center text-gray-500">{msg}</p>}
                    
                    {tasks.length > 0 ? (
                        <ul className="space-y-4">
                            {tasks.map(task => (
                                <li key={task.task_id} className="p-4 border rounded-lg shadow-sm bg-gray-50 hover:bg-gray-100 transition">
                                    <h3 className="font-bold text-lg text-text-dark">{task.title}</h3>
                                    <p className="text-gray-700 mt-1">{task.description}</p>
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
        </div>
    )
}

export default Dashboard;