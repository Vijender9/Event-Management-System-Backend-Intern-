import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"
import { connectDB } from "./database/index.js";


dotenv.config();
const app=express();
app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}))
app.use(express.json());
app.use(cookieParser());


import {router as eventRouter} from "./routes/eventRoutes.js"
import {router as registrationRouter} from "./routes/registrationRoutes.js"
import {router as userRouter} from "./routes/userRoutes.js"

app.use("/api/event",eventRouter);
app.use("/api/registration",registrationRouter);
app.use("/api/user",userRouter);
connectDB()
.then(()=>{
      app.listen(process.env.PORT || 1000,()=>{
        console.log(`Server is running at port:${process.env.PORT}`);
    })
}).catch((err)=>{
    console.log("Mongo db connection failed  in Event Management System!!",err)
})