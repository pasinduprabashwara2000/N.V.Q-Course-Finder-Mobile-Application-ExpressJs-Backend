import express from "express";
import cors from "cors";
import AuthRoutes from "./routes/AuthRoutes";
import InsituteRoutes from "./routes/InsituteRoutes";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

//Routes
app.use("/api/auth", AuthRoutes )
app.use("/api/insitute", InsituteRoutes)

//Default route
app.get("/", (req, res) => {
    res.json({
        success : true,
        message: "Mobile Application API is running"
    });
});

export default app;