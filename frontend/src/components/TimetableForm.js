import React, { useState } from "react";

function TimetableForm({ setTimetable }) {
  const [subjects, setSubjects] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [input, setInput] = useState("");

  const addItem = (type) => {
    if (input.trim()) {
      if (type === "subject") setSubjects([...subjects, input]);
      if (type === "room") setRooms([...rooms, input]);
      if (type === "dept") setDepartments([...departments, input]);
      setInput("");
    }
  };

  const generateTimetable = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/timetable/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subjects, rooms, departments }),
      });
      const data = await res.json();
      setTimetable(data.timetable);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mt-4">
      <h2 className="text-lg font-semibold mb-3">Timetable Configuration</h2>
      <div className="flex space-x-2">
        <input
          type="text"
          placeholder="Enter subject/room/department"
          className="border p-2 rounded flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={() => addItem("subject")}>Add Subject</button>
        <button className="bg-purple-500 text-white px-4 py-2 rounded" onClick={() => addItem("room")}>Add Room</button>
        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => addItem("dept")}>Add Department</button>
      </div>
      <div className="mt-4">
        <h3 className="font-semibold">Subjects: {subjects.join(", ")}</h3>
        <h3 className="font-semibold">Rooms: {rooms.join(", ")}</h3>
        <h3 className="font-semibold">Departments: {departments.join(", ")}</h3>
      </div>
      <button onClick={generateTimetable} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Generate Timetable
      </button>
    </div>
  );
}

export default TimetableForm;