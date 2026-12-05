
import { Schema, model } from "mongoose";

interface IInstitute {
    name: string;
    ownership_type: string;
    district: string;
    phone: string;
    website: string;
}

const instituteSchema = new Schema<IInstitute>(
    {
        name: {
            type: String,
            required: true,
        },

        ownership_type: {
            type: String,
            enum: ["Government", "Private"],
            required: true
        },

        district: {
            type: String,
            enum: [
                "Colombo",
                "Gampaha",
                "Kalutara",
                "Kandy",
                "Matale",
                "Nuwara Eliya",
                "Galle",
                "Matara",
                "Hambantota",
                "Jaffna",
                "Kilinochchi",
                "Mannar",
                "Mullaitivu",
                "Vavuniya",
                "Batticaloa",
                "Ampara",
                "Trincomalee",
                "Kurunegala",
                "Puttalam",
                "Anuradhapura",
                "Polonnaruwa",
                "Badulla",
                "Monaragala",
                "Ratnapura",
                "Kegalle"
            ],
            required: true
        },

        phone: {
            type: String,
            required: true,
            unique: true,
        },

        website: {
            type: String,
            required: true,
            unique: true,
        }
    },
    {
        timestamps: true
    }
);

const Institute = model<IInstitute>("Institute", instituteSchema);

export default Institute;
