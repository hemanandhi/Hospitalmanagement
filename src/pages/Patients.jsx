import React, { useState } from "react";
import PatientForm from "../components/patients/PatientForm";
import PatientTable from "../components/patients/PatientTable";

function Patients() {

  const [patients, setPatients] = useState([
    {
      id: "P001",
      name: "Rahul",
      age: 24,
      gender: "Male",
      phone: "9876543210",
      department: "Cardiology",
      priority: "Normal"
    },
    {
      id: "P002",
      name: "Meena",
      age: 31,
      gender: "Female",
      phone: "9123456780",
      department: "Neurology",
      priority: "Emergency"
    }
  ]);


  const addPatient = (patient)=>{

    const newPatient = {

      id: "P00" + (patients.length + 1),

      ...patient

    };


    setPatients([...patients,newPatient]);

  };


  return (

    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Patient Management
      </h1>


      <PatientForm addPatient={addPatient}/>


      <PatientTable patients={patients}/>


    </div>

  );

}


export default Patients;