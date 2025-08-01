import mongoose from "mongoose";
const registrationSchema= new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    event:{
        type:mongoose.Types.ObjectId,
        ref:"Event"
    }
},{timestamps:true})
export const Registration =new mongoose.model("Registration",registrationSchema)