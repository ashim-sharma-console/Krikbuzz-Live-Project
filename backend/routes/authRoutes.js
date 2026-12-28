
import express from "express";

import {
    signup,
    login,
    getCurrentUser
} from "../controllers/authController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", isAuthenticated, getCurrentUser);

export default router;
