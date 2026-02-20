const mongoose = require('mongoose');

const StudentSchema = mongoose.Schema(
    {
        name:{
            type:String,
            required:[true, 'Name is required'],
            trim:true
        },
        age:{
            type:Number,
            required:[true, 'Age is required'],
        },
        school:{
            type:String,
            required:[true, 'School is required'],
            trim:true
        },
        class:{
            type:Number,
            required:[true, 'Class is required']
        },
        topskill:{
            type:String,
            required:false,
            trim:true,
            default:"none"
        }
        
    },
    {
        timestamps:true
    }
)

const Students = mongoose.model("Students",StudentSchema);
module.exports = Students;