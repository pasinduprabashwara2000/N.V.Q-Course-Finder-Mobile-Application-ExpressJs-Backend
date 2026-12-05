import {Router} from "express";
import { createInsitute, updateInsitute, getInsitute } from "../controllers/InsituteController";

const router = Router();

router.post("/", createInsitute);
router.put("/:id", updateInsitute);
router.get("/", getInsitute);

export default router;