import express from "express"
import { login, register } from "../controllers/authController.js";

const router= express.Router();
console.log("insisde user router")
router.post("/register",register);
router.post("/login",login);

export {router}