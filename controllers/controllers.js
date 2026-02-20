
const Students = require('../models/product.model.js');

const addStudent = async(req,res)=>{
    
    try{
        const student = await Students.create(req.body)
        res.status(200).json({
            status:"success",
            message:"Student added Successfully",
            data:student
        })
    }catch(err){
        console.log(err);
        res.status(404).send({
            status:"error",
            message:`Error occured while adding the student \n${err.message}`
        })
    }
}   // Add a new student

const getAllStudents = async (req,res)=>{
    
    try{
        const students = await Students.find({});
        res.status(200).json({
            status:"success",
            message:"Students fetched Successfully",
            data:students
        })

    }catch(err){
        console.log(err);
        res.status(404).send({
            status:"error",
            message:"Error occured while fetching the students \n" + err.message
        })
    }
}

const getStudentById = async (req,res)=>{
    const {id} = req.params;
    
    try{
        const student = await Students.findById(id);
        if(!student){
            return res.status(404).json({
                status:"error",
                message:"Student not found"
            });
        }
        res.status(200).json({
            status:"success",
            message:"Student found",
            data:student
        })
    }catch(err){
        console.log(err.message);
        res.status(404).json({
            status:"error",
            message:"Error occured in finding the student\n" + err.message 
        })
    }
}

const updateStudent = async (req,res)=>{
    
    try{
        const {id} = req.params;
        const student = await Students.findByIdAndUpdate(id,req.body);
        if(!student){
            return res.status(404).json({
                status:"error",
                message:"Student not found"
            });
        }
        const updated_student = await Students.findById(id);
        res.status(200).json({
            status:"success",
            message:"Student updated Successfully",
            data:updated_student
        })

    }catch(err){
        console.log(err.message);
        res.status(200).json({
            status:"error",
            message:"Error in updating the student\n" + err.message
        })
    }
}

const deleteStudent = async (req,res)=>{
    
    try{
        const {id} = req.params;
        const student = await Students.findByIdAndDelete(id);
        if(!student){
            res.status(404).json({
                status:"error",
                message:"Student not Found"
            })
        }
        res.status(200).json({
            status:"Success",
            message:"Student Successfully Deleted"
        })
    }catch(err){
        console.log(err.message);
        res.status(200).json({
            status:"error",
            message:"Error in deleting the student\n" + err.message
        })
    }
}

module.exports = {
    addStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
}