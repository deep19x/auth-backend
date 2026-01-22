require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./config/dbconnect');

connectDB();


app.get('/',(req,res)=>{
    res.send("Hello World!");
});

const port = process.env.PORT || 3000;
app.listen(port,()=>{
    console.log(`App is listening to port = ${port}`);
});



