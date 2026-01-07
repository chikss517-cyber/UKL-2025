import express from "express";
import { authenticateToken } from "../middlewares/auth.middleware.js";
import { register, login, updateProfile, deleteProfile, getALLProfile } from "../controller/auth.controller.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/", authenticateToken, getALLProfile);
router.put("/:id", authenticateToken, updateProfile);
router.delete("/:id", authenticateToken, deleteProfile);
router.get("/protected", authenticateToken, (req, res) => {
  res.json({ message: "You accessed a protected route", user: req.user });
});

export default router; 