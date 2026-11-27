

import express from "express";
import router from "./routes/studentRouter.js";
import userrouter from "./routes/userRouter.js";


const app = express();
app.use(express.json());
import dotenv from "dotenv";

dotenv.config();


// app.use("/api/v1/students", router);

app.use("/api/v1/auth", userrouter);

export default app;







