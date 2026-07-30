import React, { useState } from "react";
import DoctorForm from "../components/doctors/DoctorForm";
import DoctorTable from "../components/doctors/DoctorTable";

function Doctors() {
  const [doctors, setDoctors] = useState([
    {
      id: "D001",
      name: "Dr. Priya",
      department: "Cardiology",
      specialization: "Heart Specialist",
      phone: "9876543210",
      experience: 10,
      status: "Available",
    },
    {
      id: "D002",
      name: "Dr. Kumar",
      department: "Neurology",
      specialization: "Brain Specialist",
      phone: "9876543211",
      experience: 8,
      status: "Busy",
    },
  ]);

  const addDoctor = (doctor) => {
    setDoctors([...doctors, doctor]);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <DoctorForm addDoctor={addDoctor} />

      <DoctorTable doctors={doctors} />
    </div>
  );
}

export default Doctors;