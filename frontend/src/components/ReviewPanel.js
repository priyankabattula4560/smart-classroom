import React from "react";

function ReviewPanel({ timetable }) {
  return (
    <div className="bg-yellow-100 p-6 rounded-lg shadow mt-4">
      <h2 className="text-lg font-semibold mb-3">Review & Approval</h2>
      <p>Please review the generated timetable. If clashes occur, suggested rearrangements will appear here.</p>
      <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded">Approve Timetable</button>
    </div>
  );
}

export default ReviewPanel;