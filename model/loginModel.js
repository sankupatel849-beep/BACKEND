 import mongoose from "mongoose";

 const LoginSchema = new mongoose.Schema ({
    username: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
},
    {
        timestamps: true
 });


 const User = mongoose.model("User", LoginSchema);

export default User;