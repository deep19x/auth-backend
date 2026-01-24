require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
const cors = require('cors');
const connectDB = require('./config/dbconnect');
const authRoute = require('./routes/auth')
const userRoute = require('./routes/user')

connectDB();

app.use(cookieParser());
app.use(express.json());

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
}))


app.use('/api/auth',authRoute);
app.use('/api/user',userRoute);


app.get('/',(req,res)=>{
    res.send("Hello World!");
});

const port = process.env.PORT || 3000;
app.listen(port,()=>{
    console.log(`App is listening to port = ${port}`);
});



