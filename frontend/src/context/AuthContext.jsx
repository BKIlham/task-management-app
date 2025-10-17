import { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [name, setName] = useState(null);
    const [expire, setExpire] = useState(null);
    const [isReady, setIsReady] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const initializeAuth = async () => {
            await refreshToken();
            setIsReady(true);
        };
        initializeAuth();
    }, []);

    const refreshToken = async () => {
        try {
            const response = await axios.get('http://localhost:5000/token');
            const accessToken = response.data.accessToken;
            setToken(accessToken);
            const decoded = jwtDecode(accessToken);
            setName(decoded.name);
            setExpire(decoded.exp);
        } catch (error) {
        }
    }

    const axiosJWT = axios.create();

    axiosJWT.interceptors.request.use(async (config) => {
        const currentDate = new Date();
        if (expire * 1000 < currentDate.getTime()) {
            const response = await axios.get('http://localhost:5000/token');
            const newAccessToken = response.data.accessToken;
            setToken(newAccessToken);
            const decoded = jwtDecode(newAccessToken);
            setName(decoded.name);
            setExpire(decoded.exp);
            config.headers.Authorization = `Bearer ${newAccessToken}`;
        } else {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    }, (error) => {
        return Promise.reject(error);
    });

    if (!isReady) {
        return <div>Loading...</div>;
    }

    return (
        <AuthContext.Provider value={{ token, name, axiosJWT }}>
            {children}
        </AuthContext.Provider>
    );
}