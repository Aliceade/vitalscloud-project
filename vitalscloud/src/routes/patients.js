import express from "express";
import {
  getAllPatients,
  getPatientById,
  createPatient,
} from "../services/patientService.js";

const router = express.Router();

// GET /api/patients
router.get("/", async (req, res) => {
  try {
    const patients = await getAllPatients();
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/patients/:id
router.get("/:id", async (req, res) => {
  try {
    const patient = await getPatientById(req.params.id);
    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/patients
router.post("/", async (req, res) => {
  try {
    const patient = await createPatient(req.body);
    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;