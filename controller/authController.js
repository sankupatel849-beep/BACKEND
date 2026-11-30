 

import User from "../model/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// LOGIN USER
export const loginStudent = async (req, res) => {
    try {

        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        // Generate Access Token
        const accessToken = jwt.sign(
            { id: user._id },
            process.env.ACCESS_SECRET,
            { expiresIn: "15m" }
        );

        // Generate Refresh Token
        const refreshToken = jwt.sign(
            { id: user._id },
            process.env.REFRESH_SECRET,
            { expiresIn: "7d" }
        );

        // Send Refresh Token in cookie
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        // Send response
        res.status(200).json({
            message: "Login successful",
            accessToken
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// REFRESH ACCESS TOKEN
export const refreshAccessToken = async (req, res) => {
    try {

        const token = req.cookies.refreshToken;

        if (!token) {
            return res.status(401).json({
                message: "Refresh token required"
            });
        }

        // Verify refresh token
        const decoded = jwt.verify(
            token,
            process.env.REFRESH_SECRET
        );

        // Generate new access token
        const newAccessToken = jwt.sign(
            { id: decoded.id },
            process.env.ACCESS_SECRET,
            { expiresIn: "15m" }
        );

        res.status(200).json({
            message: "New access token generated",
            accessToken: newAccessToken
        });

    } catch (error) {
        res.status(401).json({
            message: "Invalid or expired refresh token"
        });
    }
};
