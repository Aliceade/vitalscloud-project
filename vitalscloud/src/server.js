import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import patientRoutes from "./routes/patients.js";
import vitalRoutes from "./routes/vitals.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/patients", patientRoutes);
app.use("/api/vitals", vitalRoutes);

app.get("/", (req, res) => {
  res.send("VitalsCloud API is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});