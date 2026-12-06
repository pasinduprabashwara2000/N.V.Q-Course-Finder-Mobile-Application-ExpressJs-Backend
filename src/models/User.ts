import {Schema, Types, model} from "mongoose"

interface IUser {
    name  : string;
    email : string;
    hashedPassword : string;
    savedCourses : Types.ObjectId;
    role : string;
    isActive : boolean;
}

const userSchema = new Schema<IUser>(
    {
        name : {
            type : String,
            required : true
        },

        email : {
            type : String,
            unique : true,
            required : true,
        },

        hashedPassword : {
            type : String,
            required : true
        },

        savedCourses : {
            type : Types.ObjectId,
            ref : "Course",
            required : true
        },

        role : {
            type :String,
            enum : ["Admin", "User"],
            required : true
        },

        isActive : {
            type : Boolean,
            required : true,
            default : true
        },
    },

    {
        timestamps : true
    }
)

const User = model<IUser>("User", userSchema);

export default User;