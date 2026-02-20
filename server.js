require('dotenv').config();

const PORT = process.env.PORT || 3000;
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const router = require('./routes/routes.js');

function url(req,res,next){
    console.log(`HTTP Request: ${req.method} ${req.headers.host}${req.url}`)
    next();
}

// Middleware
app.use(express.json());
app.use(express.urlencoded({extended:false}))
app.use(url)

//Routes
app.use('/api/students',router);


//End Points
app.get('/',(req,res)=>{
    res.status(200).json({
        status:"success",
        message:'Home Page Reached'
    })
})
app.get('/about',(req,res)=>{
    res.status(200).json({
        status:"success",
        message:'About Page Reached'
    })
})





app.all('*',(req,res)=>{
    res.status(404).json({
        status:"error",
        message:'Page Not Found'
    })
})

 // Connect to MongoDB
mongoose.connect("mongodb+srv://abhivridh2:KEwaKEO6K8cLLXkT@intro.odx33gx.mongodb.net/my_database?retryWrites=true&w=majority&appName=Intro")
.then(() => {
    console.log("Connected to MongoDB successfully");
    app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})
}).catch((err) => {
    console.error("Error connecting to MongoDB:", err);
});

