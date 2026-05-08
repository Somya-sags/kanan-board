import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import connectDB from "./config/db.js";
import UserModel from "./models/UserModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import authMiddleware from "./middleware/authmiddleware.js";
import { createBoard, getBoards, getBoardDetails } from "./controllers/boardControllers.js";
import { createTask } from "./controllers/taskcontroller.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.listen(5000, () => {
    console.log("Server running on PORT 5000");
});

app.post("/signup", async (req, res) => {
    try{
    const email = req.body.email.toLowerCase().trim();
    const name = req.body.name.trim();
    const password = req.body.password.trim();
    const confirmPassword = req.body.confirmPassword.trim();

    const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    
      if (!gmailPattern.test(email)) {
          return res.status(400).json({message:"Enter valid email format"})
        }

    if(password.length < 5) return res.status(400).json({message:"Length of Password must be atleast 5"});
    if(password != confirmPassword) return res.status(400).json({message:"Passwords don't match"});

    const existingEmail = await UserModel.findOne({email});

    if(existingEmail) return res.status(400).json({message:"Email already registered."});

    const hashedpassword = await  bcrypt.hash(password,10);

    const user = await UserModel.create({
      email,
      name,
      password:hashedpassword
    })
    res.status(201).json({message:"Signup Successful"});
    }
    catch(error){
    res.status(500).json({message: error.message});
  }
})

app.post("/login", async (req,res) => {
    try{
    const email = req.body.email.toLowerCase().trim();
    const password = req.body.password;

    if(!email || !password) return res.status(400).json({message:"All Fields are required"});

    let user = await UserModel.findOne({email});

    if(!user) return res.status(400).json({message:"Incorrect Email"});

    const isMatch = await bcrypt.compare(password,user.password);
    
    if(!isMatch) return res.status(400).json({message:"Wrong Password"});

    const token = jwt.sign(
        {
            id: user._id,
            email: user.email,
            name: user.name
        },
        process.env.JWT_SECRET_KEY,
        {
            expiresIn: "7d"
        }
    );

     res.json({
      message: "Login successful",
      token
    });
    }
    catch(error){
        return res.status(500).json({message:error.message});
    }
})

app.post("/boards",authMiddleware,createBoard);

app.get("/boards",authMiddleware,getBoards);

app.get("/boards/:boardId",authMiddleware,getBoardDetails);

app.post("/tasks",authMiddleware,createTask);
