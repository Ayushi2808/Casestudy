// src/tasks/Task3/DoctorPatientDetails.tsx
import React from "react";
import { useParams, Link } from "react-router-dom";

const DoctorPatientDetails: React.FC = () => {
  // useParams returns Record<string,string | undefined> by default in v6
  const params = useParams();
  const doctorId = params.doctorId;
  const patientId = params.patientId;

  // validate that both IDs exist and are numeric
  const isValidId = (id?: string) => id !== undefined && !isNaN(Number(id));

  if (!isValidId(doctorId) || !isValidId(patientId)) {
    return <p style={{ color: "red" }}>Error: Invalid doctorId or patientId</p>;
  }

  return (
    <div>
      <h2>Doctor & Patient Details</h2>
      <p>Doctor ID: {doctorId}</p>
      <p>Patient ID: {patientId}</p>
      <Link to="/doctors">Back to Doctor List</Link>
    </div>
  );
};

export default DoctorPatientDetails;