 import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String,
    email: String
});

const Student = mongoose.model('Student', studentSchema);

export default Student;