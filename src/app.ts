import express from "express";
import cors from "cors";
import AuthRoutes from "./routes/AuthRoutes";
import InsituteRoutes from "./routes/InsituteRoutes";
import CourseRoutes from "./routes/CourseRoutes";
import UserRoutes from "./routes/UserRoutes";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

//Routes
app.use("/api/auth", AuthRoutes );
app.use("/api/insitute", InsituteRoutes);
app.use("/api/course", CourseRoutes);
app.use("/api/user", UserRoutes);

//Default route
app.get("/", (req, res) => {
    res.json({
        success : true,
        message: "Mobile Application API is running"
    });
});

export default app;