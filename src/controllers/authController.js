import { User } from "../models/User.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import { asyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const register= asyncHandler(async(req,res)=>{
    console.log("inside register user ")
    const{name,email,password,role}= req.body;
     if(!name || !email || !password){
        throw new ApiError(404,"Name ,Email or password required");
     }
     const alreadyExist= await User.findOne({email});
     if(alreadyExist){
        throw new ApiError(404,"User already exist");
     }
     const hashedPassword= await bcrypt.hash(password,10);
     const user= await User.create({
        name,
        email,
        password:hashedPassword,
        role
     });
     res.status(200).json(new ApiResponse(200,user,"User is registered Syccessfully"))
});

const login= asyncHandler(async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        throw new ApiError(404,"Email or password Required")

        }
        const user= await User.findOne({email});
        if(!user){
            throw new ApiError(404,"user does not exist")
        }
        const validPassword= await bcrypt.compare(password,user.password);
        if(!validPassword){
            throw new ApiError(404,"Password does not match")
        }

        const token=jwt.sign({id:user._id, role:user.role},process.env.JWT_SECRET,{
             expiresIn: '1d'
        });
        res.status(200).json(new ApiResponse(200,{user,token},"User is Logged in Successfully"));

    }
)

export {register,login}