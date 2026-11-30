import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,      
    required: true,
    minLength: 6
  },
  age : {
    type: Number,
    required : true
  },
  number: {
    type: Number,
    required: true
  },
  refreshToken: {
    type: String
}

}, 
{
    timestamps:true
});

const User = mongoose.model('User', UserSchema);   
export default User;   