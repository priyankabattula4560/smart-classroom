import express from "express";
const router = express.Router();

// Mock timetable generator
router.post("/generate", (req, res) => {
  const { subjects, rooms, departments } = req.body;

  // Simple demo timetable
  const timetable = {
    Monday: ["Math", "Physics", "Break", "Chemistry"],
    Tuesday: ["English", "Biology", "Break", "CS"],
    Wednesday: ["History", "Math", "Break", "Lab"]
  };

  res.json({ timetable });
});

// Mock approval
router.post("/approve", (req, res) => {
  res.json({ success: true, message: "Timetable approved successfully!" });
});

export default router;