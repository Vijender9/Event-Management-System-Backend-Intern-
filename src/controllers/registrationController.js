import { Event } from "../models/Event.model.js";
import { Registration } from "../models/Registration.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/AsyncHandler.js";

const registerForEvent= asyncHandler(async(req,res)=>{
    const eventId= req.params.id;
    const userId= req.user.id;

    const event= await Event.findById(eventId);
    if(!event){
        throw new ApiError(404,"Event not found");
    }
  if(!event.approved){
    throw new ApiError(404,"Event is not approved for registration")
  }
  const regCount= await Registration.countDocument({event:eventId});
  if(regCount>=event.capacity){
    throw new ApiError(404,"Event capacity Reached");
  };



const alreadyRegistered= await Registration.findOne({user:userId,event:eventId});
if(alreadyRegistered){
    throw new ApiError(404,"User already registered")
}

const registration= await Registration.create({
    user:userId,
    event:eventId,
})

res.status(200).josn(new ApiResponse(200,registration,"Registration for the event is Successfull"))

})
 
const cancelRegistration= asyncHandler(async(req,res)=>{
    const registrationId= req.params.id;

    const registration= await Registration.findById(registrationId);
    if(!registration){
        throw new ApiError(404,"Regitraion for event not found");
    }
    if(registration.user.toString()!==req.user.id && req.user.role!=='admin'){
        throw new ApiError(404,"Not authorized to cancel this registration")
    }
    await registration.remove();
    res.status(200).json(new ApiResponse(200,registration,"Registration cancelled"))
})

 const getRegistrationByEvent = asyncHandler(async(req,res)=>{
         const eventId= req.params.eventId;
         const registration= await Registration.find({event:eventId}).populate('user','name,email');
      res.status(200).json(new ApiResponse(200,registration,"All registration fore event is threre"))
 }) 



export {registerForEvent,cancelRegistration,getRegistrationByEvent}