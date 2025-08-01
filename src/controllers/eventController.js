import { Event } from "../models/Event.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/AsyncHandler.js";

const createEvent= asyncHandler(async(req,res)=>{
    const {title,description,date,time,location,capacity}=req.body;
    if(!title || !description || !date || !time || !location || !capacity){
        throw new ApiError(404,"All fields are required");
    }
    const event= await Event.create({
        title,
      description,
      date,
      time,
      location,
      capacity,
      createdBy:req.user.id
    })
    res.status(201).json(new ApiResponse(200,event,"Event created Successfully"))
})

const updateEvent =asyncHandler(async(req,res)=>{
    const event= await Event.findById(req.params.id);
    if(!event){
        throw new ApiError(404,"Event does not exist")

    }
    if(event.createdBy.toString()!==req.user.id && req.user.role!=='admin'){
        throw new ApiError("Only Admin is authorized to update this event")
    }
    Object.assign(event, req.body);// check this one
    await event.save();
    res.status(200).json(new ApiResponse(200,event,"Event updated Successfully"))
})
const getEvents= asyncHandler(async(req,res)=>{
       const{date,location}=req.query;
       let query= {approved:true};
       if(date)query.date=date;
       if(location)query.location=location;
       const events= await Event.find(query).populate('createdBy','name email')

       res.status(200).json(new ApiResponse(200,events,"All events  based on search fetched succesfully "))
})

 const getEventById= asyncHandler(async(req,res)=>{
    const event= await Event.findById(req.params.id).populate('createdBy','name email');
    if(!event){
        throw new ApiError(404,"Event does not Exist");
    }
    res.status(200).json(new ApiResponse(200,event,"Event Fetched successfully"))
 })

 const approveEvent =asyncHandler(async(req,res)=>{
    console.log("inside for approval by admin")
    const event= await Event.findById(req.params.id);
    if(!event){
        throw new ApiError(404,"Event not found");
    }
    event.approved= true;
    await event.save();
    res.status(200).json(new ApiResponse(200,event,"Event Approved"))
 })

 const deleteEvent= asyncHandler(async(req,res)=>{
    const event= await Event.findById(req.params.id);
    if(!event){
        throw new ApiError(404,"Event not found!");
    }
    await event.remove();
    res.status(200).json(new ApiResponse(200,event,"Event removed"));
 })

export {createEvent,updateEvent,getEvents,getEventById,approveEvent,deleteEvent}