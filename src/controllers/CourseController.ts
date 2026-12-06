import { Request, Response} from "express";
import Course from "../models/Course";

//POST /api/course/
export const createCourse = async (req : Request, res : Response) => {
    try {
        const {insituteId, name, sector, nvqLevel, durationMonths, fee_lkr} = req.body

        if (!insituteId || !name || !sector || !nvqLevel || !durationMonths || !fee_lkr) {
            return res.status(400).json({
                message : "All Fields are required"
            });
        }

        const course = await Course.create({insituteId, name, sector, nvqLevel, durationMonths, fee_lkr});

        res.status(201).json({
            message : "Course Saved Successfully",
            data : course
        });

    } catch (error) {
        res.status(500).json({
            message : "Failed to Save Course : ", error
        });
    }
}

//PUT /api/course/:
export const updateCourse = async (req : Request, res : Response) => {
    try {
        const {insituteId, name, sector, nvqLevel, durationMonths, fee_lkr} = req.body;
        
        const course = await Course.findByIdAndUpdate(req.params.id,
            {insituteId, name, sector, nvqLevel, durationMonths, fee_lkr},
            {new : true, runValidators : true}
        );

        if (!course) {
            return res.status(404).json({
                message : "Course Not Found"
            });
        }

        res.json({
            message : "Course Updated Successfully",
            data : course
        });

    } catch (error) {
        return res.status(500).json({
            message : "Failed to Update Course : ", error
        });
    }
}

//DELETE /api/course/:id
export const deleteCourse = async (req: Request, res :  Response) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course){
            return res.status(404).json({
                message : "Course Not Found"
            });
        }

        res.json({
            message : "Course Deleted Sucessfully"
        });

    }  catch (error) {
        res.status(500).json({
            message : "Course Deleted Sucessfully"
        });
    }
}

//GET /api/course/
export const getCourse = async (req : Request, res : Response) => {
    try {
        const course = await Course.find().sort({ createdAt : -1 })
        return res.json(course);
    } catch (error) {
        res.status(500).json({
            message : "Failed to load Courses : ", error
        });
    }
}