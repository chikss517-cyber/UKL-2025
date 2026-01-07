import express from "express";
import {
    getDailySalesReport,
    getDiscountReport

} from "../controller/laporan.controller.js";

const router = express.Router();

router.get("/daily", getDailySalesReport);
router.get("/discount", getDiscountReport);

export default router;