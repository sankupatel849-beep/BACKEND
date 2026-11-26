import Student from "../model/student.js";

// 1. CREATE STUDENT
export const createStudent = async (req, res) => {
    try {
        const { name, age, course, email } = req.body;

        const student = await Student.create({
            name,
            age,
            course,
            email
        });

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            data: student
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 2. GET ALL STUDENTS
export const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            success: true,
            data: students
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 3. GET STUDENT BY ID
export const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            data: student
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 4. UPDATE STUDENT
export const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            data: student
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// 5. DELETE STUDENT
export const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully",
            data: student
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};