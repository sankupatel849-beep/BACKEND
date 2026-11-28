
import User from "../model/user.js";

export const createUser = async  (req,res) => {
    try {
        const { username, email, password, age, number } = req.body;

        if (!username || !email || !password || !age || !number) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters"
            });
        }

        const userallready =  await User.findOne({ email });

        if (userallready) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashPassword = await bcrypt.hash(password,10);

        const user =  User.create({
            username,
            email,
            password: hashPassword,
            age,
            number
        })
        res.status(201).json({
            message: "User created successfully",
            data: user
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



export const userLogin = async (req,res) => {
    try {
        
    } catch (error) {
        
    }
}