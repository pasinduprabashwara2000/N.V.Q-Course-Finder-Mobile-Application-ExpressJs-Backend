import { Request, Response } from "express";
import Institute from "../models/Insitute";

//POST /api/insitute/
export const createInsitute = async (req : Request, res : Response) => {
    try {
        const { name, ownership_type, district, phone, website} = req.body;

        if(!name || !ownership_type || !district || !phone || !website) {
            return res.status(400).json({
                message : "All Fields are required"
            });
        }

        const insitute  = await Institute.create({name, ownership_type, district, phone, website});

        res.status(201).json({
            message : "Insitute Saved Successfully",
            data : insitute
        });

    } catch (error) {
        res.status(500).json({
            message : "Failed to Save Insitute : ", error
        });
    }
}

//PUT /api/season/:id
export const updateInsitute = async (req : Request, res : Response) => {
    try {
        const {name, ownership_type, district, phone, website} = req.body;

        const insitute = await Institute.findByIdAndUpdate(req.params.id,
            {name, ownership_type, district, phone, website},
            {new : true, runValidators : true});
        
        if (!insitute) {
            return res.status(404).json({
                message : "Insitute Not Found"
            });
        }    

        res.json({
            message : "Insitute Updated Successfully",
            data : insitute
        });

    } catch (error) {
        return res.status(500).json({
            message : "Failed to Update Insitute : ", error
        });
    }
}

//GET /api/insitute/
export const getInsitute = async (req : Request, res: Response) => {
    try {
        const insitute = await Institute.find().sort({ createdAt : -1})
        return res.json(insitute);
    } catch (error) {
        res.status(500).json({
            message : "Failed to load Insitutes : ", error
        });
    }
}