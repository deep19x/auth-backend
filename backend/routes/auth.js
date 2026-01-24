const User = require('../models/user');
const express = require('express');
const bcrypt = require('bcryptjs')
const router = express.Router();
const jwt = require('jsonwebtoken');
const authMiddleware = require('../middleware/auth');

router.post('/register', async (req, res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists!" });
        }

        const hashedPass = await bcrypt.hash(password, 10);

        const user = await User.create({
            email,
            password: hashedPass,
        });

        res.status(201).json({
            message: "User Registered",
            userId: user._id,
            email: user.email,
        });


    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if(!user){
            res.status(500).json({message:"User not Found"});
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            res.status(500).json({ message: "Invalid Credentials" });
        }

        const token = jwt.sign(
            {userId:user._id,email:user.email},
            process.env.JWT_SECRET,
            {expiresIn:"1h"}
        );

        res.cookie('token',token,{
            httpOnly:true,
            sameSite:'strict',
            maxAge: 60*60*1000,
        })

        res.status(200).json({
            message:"User Login Successful!",
        });
        

    } catch (error) {
        res.status(500).json({message:"Server Problem",error:error.message});
    }

});

router.get('/me',authMiddleware,(req,res)=>{
    res.json({
        message:"Protected route successful",
        user:req.user
    })
});

module.exports = router;