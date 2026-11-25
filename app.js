
import express from 'express';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import Student from './model/student.js';

dotenv.config();

const app = express();

app.use(express.json());

connectDB();



app.get('/', (req, res) => {
    res.send('Welcome to the Student Management API');
}   )
// CREATE - Add Student
app.post('/add', async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: 'Student added successfully',
            data: student
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// READ - Get All Students
app.get('/all', async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// UPDATE - Update Student
app.put('/update/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully',
            data: student
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// DELETE - Delete Student
app.delete('/delete/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully'
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});









