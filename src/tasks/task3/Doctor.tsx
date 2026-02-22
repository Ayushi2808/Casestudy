// src/tasks/Task3/DoctorList.tsx
import React from "react";
import { Link } from "react-router-dom";

const doctors = [
  { id: 1, name: "Dr. Smith", patientId: 101 },
  { id: 2, name: "Dr. Jane", patientId: 102 },
];

const DoctorList: React.FC = () => {
  return (
    <div>
      <h2>Doctors</h2>
      <ul>
        {doctors.map((d) => (
          <li key={d.id}>
            {d.name} —{" "}
            <Link to={`/doctors/${d.id}/patients/${d.patientId}`}>
              View Patient {d.patientId}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DoctorList;