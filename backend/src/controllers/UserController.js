import Users from "../models/UserModel.js";
import bycrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const Register = async(req, res) => {
    const { name, username, password, confPassword } = req.body;
    if (password !== confPassword) return res.status(400).json(
        {
            msg: "Password dan Confirm Password tidak cocok"
        }
    );
    
    const userExists = await Users.findOne({
        where: {
            username: username
        }
    });
    
    if (userExists) return res.status(400).json(
        {
            msg: "Username sudah digunakan"
        }
    );
    
    const salt = await bycrypt.genSalt();
    const hashPassword = await bycrypt.hash(password, salt);
    
    try {
        await Users.create({
            name: name,
            username: username,
            password: hashPassword
        });
        res.json(
            {
                msg: "Register Berhasil"
            }
        );
    } catch (error) {
        console.log(error);
        res.status(500).json(
            {
                msg: "Terjadi kesalahan pada server"
            }
        );
    }  
};

export const Login = async (req, res) => {
    try {
        const user = await Users.findOne({
            where: {
                username: req.body.username
            }
        });
        
        if(!user) return res.status(404).json(
            {
                msg: "Username tidak ditemukan"
            }
        );
        
        const match = await bycrypt.compare(req.body.password, user.password);
        
        if(!match) return res.status(400).json(
            {
                msg: "Password Salah"
            }
        );
        
        const { user_id, name, username } = user;
        const accessToken = jwt.sign(
            {
                userId: user_id, name, username
            },
            process.env.ACCESS_TOKEN_SECRET,
            {
                expiresIn: '20s'
            }
        );
        const refreshToken = jwt.sign(
            {
                userId: user_id, name, username
            },
            process.env.REFRESH_TOKEN_SECRET,
            {
                expiresIn: '1d'
            }
        );

        await Users.update({refresh_token: refreshToken}, { where: { user_id: user_id } });

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000
        });

        res.json({ accessToken });
    } catch (error) {
        console.log(error);
        res.status(404).json(
            {
                msg: "Username tidak ditemukan"
            }
        );
    }
};

export const refreshToken = async(req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        if(!refreshToken) return res.sendStatus(401);

        const user = await Users.findOne({ where: { refresh_token: refreshToken } });
        if(!user) return res.sendStatus(403);

        jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {
            if(err) return res.sendStatus(403);
            const { user_id, name, username } = user;
            const accessToken = jwt.sign({userId: user_id, name, username}, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '20s' });
            res.json({ accessToken });
        });
    } catch (error) {
        console.log(error);
    }
};

export const Logout = async(req, res) => {
    const refreshToken = req.cookies.refreshToken;
    if(!refreshToken) return res.sendStatus(204);

    const user = await Users.findOne({ where: { refresh_token: refreshToken } });
    if(!user) return res.sendStatus(204);

    await Users.update({refresh_token: null}, { where: { user_id: user.user_id } });

    res.clearCookie('refreshToken');
    return res.sendStatus(200);
};