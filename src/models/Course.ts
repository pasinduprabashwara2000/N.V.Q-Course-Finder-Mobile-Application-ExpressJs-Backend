
import { Schema, model, Types } from "mongoose";

interface ICourse {
    InsituteId: Types.ObjectId;
    name: string;
    sector: string;
    nvqLevel: string;
    durationMonths: string;
    fee_lkr: number;
}

const courseSchema = new Schema<ICourse>(
    {
        InsituteId: {
            type: Schema.Types.ObjectId,
            ref: "Insitute",
            required: true
        },

        name: {
            type: String,
            required: true
        },

        sector: {
            type: String,
            enum: [
                "Information Technology",
                "Engineering",
                "Construction",
                "Automobile",
                "Electrical and Electronics",
                "Hospitality and Tourism",
                "Food and Beverage",
                "Healthcare",
                "Agriculture",
                "Business Management",
                "Accounting and Finance",
                "Beauty Culture",
                "Textile and Garment",
                "Telecommunication",
                "Media and Communication",
                "Logistics and Supply Chain",
                "Welding and Fabrication",
                "Plumbing",
                "Refrigeration and Air Conditioning",
                "Other"
            ],
            required: true
        },

        nvqLevel: {
            type: String,
            enum: ["L4", "L5", "L6"],
            required: true
        },

        durationMonths: {
            type: String,
            enum: ["6 Months", "1 Year", "2 Years"],
            required: true
        },

        fee_lkr: {
            type: Number,
            required: true,
            min: 0
        }
    },
    {
        timestamps: true
    }
);

const Course = model<ICourse>("Course", courseSchema);

export default Course;
