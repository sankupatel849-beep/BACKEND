 export const createStudent = async (req, res) => {
    try {
        const student = await Student.find();

        res.status(200).json ({
            success: true,
            message: 'Student created successfully',
            data: students

        })

    } catch (error) {
        next(error);
    }
};