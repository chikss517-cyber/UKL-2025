import express from "express";
import {
    getEstimasi,
    getAllEstimasi
} from "../controller/estimasi.controller.js";

const router = express.Router();

router.get("/:id", getEstimasi);
router.get("/", getAllEstimasi);

export default router;