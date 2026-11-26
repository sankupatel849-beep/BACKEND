 import express from "express";
import { createStudent,getAllStudents, updateStudent,deleteStudent } from "../controller/studentController.js";
 
 
 
 const router = express.Router();
 
 router.post("/create" , createStudent);
 router.get("/find" ,getAllStudents);
 router.put("/:id" , updateStudent);
 router.delete("/:id" , deleteStudent);


 export default router;