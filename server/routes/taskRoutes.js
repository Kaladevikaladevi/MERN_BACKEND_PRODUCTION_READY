import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/tasks", authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "Protected tasks data",
    userId: req.user
  });
});

export default router;
