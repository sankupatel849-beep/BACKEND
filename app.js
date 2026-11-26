

import express from "express";
import router from "./routes/studentRouter.js";


const app = express();
app.use(express.json());
// import dotenv from "dotenv";

// dotenv.config();


app.use("/api/v1/students", router);


export default app;







