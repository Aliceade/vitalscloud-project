import express from "express";
import { getAllVitals, createVital } from "../services/vitalService.js";

const router = express.Router();

// GET /api/vitals
router.get("/", async (req, res) => {
  try {
    const vitals = await getAllVitals();
    res.json(vitals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/vitals
router.post("/", async (req, res) => {
  try {
    const vital = await createVital(req.body);
    res.status(201).json(vital);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;