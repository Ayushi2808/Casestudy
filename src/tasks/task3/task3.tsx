import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DoctorList from "./Doctor";
import DoctorPatientDetails from "./Drpat";

const Task3: React.FC = () => {
  return (
    <Router>
      <div>
        <h2>Task 3: Doctor-Patient Routing</h2>
        <Routes>
          <Route path="/doctors" element={<DoctorList />} />
          <Route
            path="/doctors/:doctorId/patients/:patientId"
            element={<DoctorPatientDetails />}
          />
        </Routes>
      </div>
    </Router>
  );
};

export default Task3;