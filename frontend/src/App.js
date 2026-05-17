import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import TimetableForm from "./components/TimetableForm";
import TimetableGrid from "./components/TimetableGrid";
import ReviewPanel from "./components/ReviewPanel";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [timetable, setTimetable] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="container mx-auto p-4">
        {!isLoggedIn ? (
          <Login onLogin={() => setIsLoggedIn(true)} />
        ) : (
          <>
            <TimetableForm setTimetable={setTimetable} />
            {timetable && <TimetableGrid timetable={timetable} />}
            {timetable && <ReviewPanel timetable={timetable} />}
          </>
        )}
      </div>
    </div>
  );
}

export default App;