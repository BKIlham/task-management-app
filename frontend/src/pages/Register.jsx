import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {

    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confPassword, setConfPassword] = useState('');
    const [msg, setMsg] = useState('');
    const navigate = useNavigate();
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confPasswordVisible, setConfPasswordVisible] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/register', {
                name: name,
                username: username,
                password: password,
                confPassword: confPassword
            });
            navigate("/login");
        } catch (error) {
            if (error.response) {
                setMsg(error.response.data.msg);
            }
        }
    }

    return (
        <section className="bg-[var(--color-background)] min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md lg:max-w-lg">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-[var(--color-text-light)]">Ayo Mulai!</h1>
                    <p className="text-gray-400 mt-2">Buat akunmu untuk mulai mengatur semua tugas.</p>
                </div>

                <div className="bg-[var(--color-primary)] p-8 rounded-xl shadow-lg">
                    <form onSubmit={handleRegister}>
                        {msg && (
                            <div className="bg-red-200 text-red-800 text-center p-2 rounded-md mb-4">
                                {msg}
                            </div>
                        )}

                        <div className="relative mb-4">
                            <FaUser className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-600" />
                            <input
                                type="text"
                                className="w-full pl-12 pr-4 py-3 bg-[var(--color-text-light)] rounded-md text-[var(--color-text-dark)] font-medium placeholder-gray-500 border border-[var(--color-text-dark)] focus:outline-none"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Masukkan Nama Lengkap"
                                required
                            />
                        </div>
                        <div className="relative mb-4">
                            <FaUser className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-600" />
                            <input
                                type="text"
                                className="w-full pl-12 pr-4 py-3 bg-[var(--color-text-light)] rounded-md text-[var(--color-text-dark)] font-medium placeholder-gray-500 border border-[var(--color-text-dark)] focus:outline-none"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Masukkan Username"
                                required
                            />
                        </div>
                        <div className="relative mb-4">
                            <FaLock className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-600" />
                            <input
                                type={passwordVisible ? "text" : "password"}
                                className="w-full pl-12 pr-12 py-3 bg-[var(--color-text-light)] rounded-md text-[var(--color-text-dark)] font-medium placeholder-gray-500 border border-[var(--color-text-dark)] focus:outline-none"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Masukkan Password"
                                required
                            />
                            <button type="button" onClick={() => setPasswordVisible(!passwordVisible)} className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-600 hover:text-gray-900">
                                {passwordVisible ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                        <div className="relative mb-6">
                            <FaLock className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-600" />
                            <input
                                type={confPasswordVisible ? "text" : "password"}
                                className="w-full pl-12 pr-12 py-3 bg-[var(--color-text-light)] rounded-md text-[var(--color-text-dark)] font-medium placeholder-gray-500 border border-[var(--color-text-dark)] focus:outline-none"
                                value={confPassword}
                                onChange={(e) => setConfPassword(e.target.value)}
                                placeholder="Konfirmasi Password"
                                required
                            />
                            <button type="button" onClick={() => setConfPasswordVisible(!confPasswordVisible)} className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-600 hover:text-gray-900">
                                {confPasswordVisible ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                        <button type="submit" className="w-full bg-[var(--color-background)] hover:bg-gray-800 text-[var(--color-text-light)] font-bold py-3 px-4 rounded-md transition duration-300">
                            Daftar
                        </button>
                    </form>

                    <p className="text-center mt-6 text-[var(--color-text-dark)]">
                        Sudah punya akun?{' '}
                        <Link to="/login" className="font-bold hover:underline">
                            Masuk
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Register;