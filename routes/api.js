import express from "express";
import { getQuestions, submitResponse } from "../controllers/questionController.js";

const router = express.Router();

router.get("/", getQuestions);
router.post("/response", submitResponse);

export default router;
