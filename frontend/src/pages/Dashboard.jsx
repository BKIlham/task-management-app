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
        <>
            <Navbar />
            <div className="container mx-auto mt-8 px-6">
                <h1 className="text-3xl font-bold text-gray-800">Selamat Datang, {name}!</h1>
                <p className="text-gray-600 mt-2">Ini adalah daftar tugas Anda.</p>

                <div className="mt-8">
                    {tasks.length > 0 ? (
                        <ul>
                            {tasks.map(task => (
                                <li key={task.task_id}>{task.title}</li>
                            ))}
                        </ul>
                    ) : (
                        <p>Anda belum memiliki tugas.</p>
                    )}
                </div>
            </div>
        </>
    )
}

export default Dashboard;