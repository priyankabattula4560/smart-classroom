import React from "react";

function TimetableGrid({ timetable }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow mt-4">
      <h2 className="text-lg font-semibold mb-3">Generated Timetable</h2>
      <table className="table-auto border-collapse w-full border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Day</th>
            <th className="border px-4 py-2">Classes</th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(timetable).map((day) => (
            <tr key={day}>
              <td className="border px-4 py-2 font-semibold">{day}</td>
              <td className="border px-4 py-2">{timetable[day].join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TimetableGrid;