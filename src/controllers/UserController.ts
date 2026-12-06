import { Request, Response } from "express";
import User from "../models/User";

//POST /api/user/
export const createUser = async (req : Request, res : Response) => {
    try {
        const { name, email, hashedPassword, savedCourses, role, isActive} = req.body;

        if(!name || !email || !hashedPassword || !savedCourses || !role || !isActive ) {
            return res.status(400).json({
                message : "All Fields are required"
            });
        }
        
        const user = await User.create({name, email, hashedPassword, savedCourses, role, isActive});

        res.status(201).json({
            message : "User Created Successfully",
            data : user
        });

    } catch (error) {
        res.status(500).json({
            message : "Failed to save User : ", error
        });
    }
}

//PUT /api/user/:id
export const updateUser = async (req : Request, res : Response) => {
    try {
        const { name, email, hashedPassword, savedCourses, role, isActive} = req.body

        const user = await User.findByIdAndUpdate(req.params.id, {
        name, email, hashedPassword, savedCourses, role, isActive},
        {new : true, runValidators : true}
    );

    if(!user) {
        return res.status(404).json({
            message : "User Not Found" 
        });
    }

    res.json({
        message : "User Update Successfully",
        data : user
    });
        
    } catch (error) {
        res.status(500).json({
            message : "Failed to Update User : ", error
        });
    }
}

//GET /api/course/
export const getUser = async (req : Request, res : Response) => {
    try {
        const user = await User.find().sort({ createdAt : -1 })
        return res.json(user);
    } catch (error) {
        res.status(500).json({
            message : "Failed to load Users : ", error
        });
    }
}