import mongoose from "mongoose";

const eventSchema= new mongoose.Schema({
   title:{
    type:String
   },
   description:{
    type:String
   },
   date:{
    type: Date,
   },
   time:{
    type:String
   },
   location:{
    type:String
   }
,
capacity:{
    type:Number
},
createdBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
},
approved:{
    type:Boolean,
    default:false
}

},{
    timestamps:true
})
export const Event=new mongoose.model("Event",eventSchema);