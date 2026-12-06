import {Router} from "express";
import { createCourse, updateCourse, deleteCourse, getCourse } from "../controllers/CourseController";

const router = Router();

router.post("/", createCourse)
router.put("/:id", updateCourse)
router.delete("/:id", deleteCourse)
router.get("/", getCourse)

export default router;