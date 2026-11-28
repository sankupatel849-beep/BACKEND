 import express from "express";
 import { createUser,userLogin } from "../controller/userController.js";
 

 const router = express.Router();

router.post("/register" , createUser);

router.post("/login", userLogin);










 export default router;
