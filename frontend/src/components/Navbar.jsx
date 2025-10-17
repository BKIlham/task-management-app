import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await axios.delete('http://localhost:5000/logout');
            navigate("/login");
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <nav className="bg-background shadow-md">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-primary">Task Management App</h1>
                <button 
                    onClick={handleLogout}
                    className="bg-primary hover:bg-yellow-300 text-text-dark font-bold py-2 px-4 rounded-md transition duration-300"
                >
                    Keluar
                </button>
            </div>
        </nav>
    )
}

export default Navbar;