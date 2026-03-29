import User from "../models/User.js";   
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


const generateToken= (id, role) => {
    return jwt.sign({id, role}, process.env.JWT_SECRET,{
        expiresIn:"7d"
    });
};


export const registerUser = async (req, res ) =>{
    try {
        const {name, email, password, role} = req.body;
        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({
                message: "user already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        res.status(201).json({
            message:"User registered Successfully",
            token: generateToken(user._id, user.role)
        });
    } catch (err) {
        res.status(500).json({
            message:err.message
        });
    }
};


export const loginUser = async (req, res)=>{
    try {
        const {email,password} = req.body;
        const user = await User.findOne({email});

        if(!user){
            return res.status(404).json({
                message: "user not found"
            });
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.status(401).json({
                message: "Invalid Credentials"
            });
        }

        res.status(200).json({
            message:"Login Successful",
            token: generateToken(user._id, user.role)
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};