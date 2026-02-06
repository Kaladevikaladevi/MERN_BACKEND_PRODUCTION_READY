import express from "express";
import {
  registerValidation,
  loginValidation
} from "../middlewares/validationMiddleware.js";

import { register, login } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerValidation, register);
router.post("/login", loginValidation, login);

export default router;
