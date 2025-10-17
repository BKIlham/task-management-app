import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Navbar = ({ name }) => {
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
        <nav className="bg-[var(--color-background)] shadow-lg">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-[var(--color-primary)]">TugasKu</h1>
                <div className="flex items-center space-x-4">
                    <span className="text-[var(--color-text-light)] hidden md:block">Halo, {name}</span>
                    <button 
                        onClick={handleLogout}
                        className="bg-[var(--color-primary)] hover:bg-yellow-300 text-[var(--color-text-dark)] font-bold py-2 px-4 rounded-md transition duration-300"
                    >
                        Keluar
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;