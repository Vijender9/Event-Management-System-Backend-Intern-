import express from "express";
import { authMiddleware, isAdmin } from "../middlewares/authMiddleware.js";
import { approveEvent, createEvent, deleteEvent, getEventById, getEvents, updateEvent } from "../controllers/eventController.js";


const router= express.Router();
router.post('/create',authMiddleware,createEvent)
router.get("/",getEvents);
router.get("/:id",getEventById);
router.put("/:id",authMiddleware,updateEvent);
router.delete("/:id",authMiddleware,deleteEvent);
router.patch("/:id/approve",authMiddleware,isAdmin,approveEvent);

export  {router}