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
        res.status(400).json(
            {
                msg: "Username sudah Digunakan"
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
        
        const userId = user.user_id;
        const name = user.name;
        const username = user.username;
        
        const accessToken = jwt.sign({userId, name, username}, process.env.ACCESS_TOKEN_SECRET, {
            expiresIn: "20s"
        });
        
        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            maxAge: 20 * 1000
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