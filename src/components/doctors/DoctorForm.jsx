import React, { useState } from "react";

function DoctorForm({ addDoctor }) {
  const [doctor, setDoctor] = useState({
    id: "",
    name: "",
    department: "",
    specialization: "",
    phone: "",
    experience: "",
    status: "Available",
  });

  const handleChange = (e) => {
    setDoctor({
      ...doctor,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addDoctor(doctor);

    setDoctor({
      id: "",
      name: "",
      department: "",
      specialization: "",
      phone: "",
      experience: "",
      status: "Available",
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">
      <h2 className="text-2xl font-bold mb-4">Register Doctor</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

        <input
          type="text"
          name="id"
          placeholder="Doctor ID"
          value={doctor.id}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          name="name"
          placeholder="Doctor Name"
          value={doctor.name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <select
          name="department"
          value={doctor.department}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Department</option>
          <option>Cardiology</option>
          <option>Neurology</option>
          <option>Orthopedics</option>
          <option>General Medicine</option>
          <option>Dental</option>
          <option>Pediatrics</option>
          <option>Emergency</option>
        </select>

        <input
          type="text"
          name="specialization"
          placeholder="Specialization"
          value={doctor.specialization}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={doctor.phone}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          type="number"
          name="experience"
          placeholder="Experience (Years)"
          value={doctor.experience}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <select
          name="status"
          value={doctor.status}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Available</option>
          <option>Busy</option>
          <option>On Leave</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white rounded px-4 py-2"
        >
          Add Doctor
        </button>

      </form>
    </div>
  );
}

export default DoctorForm;