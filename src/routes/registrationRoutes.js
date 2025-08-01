import express from "express"
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { cancelRegistration, getRegistrationByEvent, registerForEvent } from "../controllers/registrationController.js";


const router= express.Router();
router.post('/:id/register',authMiddleware,registerForEvent);
router.delete("/:id/cancel",authMiddleware,cancelRegistration);
router.get('/event/:eventId',authMiddleware,getRegistrationByEvent);

export {router}