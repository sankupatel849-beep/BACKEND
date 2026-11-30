
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import router from "./routes/studentRouter.js";
import userrouter from "./routes/userRouter.js";
import authRouter from "./routes/authRouter.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/students", router);
app.use("/api/v1/users", userrouter);
app.use("/api/v1/auth", authRouter);

export default app;
