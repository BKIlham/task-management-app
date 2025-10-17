import React from 'react';
import Navbar from '../components/Navbar'; // Import Navbar

const Dashboard = () => {
    return (
        <>
            <Navbar />
            <div className="container mx-auto mt-8 px-6">
                <h1 className="text-3xl font-bold text-gray-800">Selamat Datang di Dasbor Anda</h1>
                <p className="text-gray-600 mt-2">Ini adalah tempat di mana semua tugas Anda akan ditampilkan.</p>  
            </div>
        </>
    )
}

export default Dashboard;