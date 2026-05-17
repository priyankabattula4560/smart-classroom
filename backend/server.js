import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import timetableRoutes from "./routes/timetable.js";

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/timetable", timetableRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});