 
import express from "express";

import {
    loginStudent,
    refreshAccessToken
} from "../controller/authController.js";

const router = express.Router();

router.post("/login", loginStudent);

router.post("/refresh", refreshAccessToken);

export default router;
