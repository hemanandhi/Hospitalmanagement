import { useState } from "react";

function PatientForm() {
  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    department: "",
    priority: "",
  });

  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Patient Details:", patient);

    alert("Patient Registered Successfully!");

    setPatient({
      name: "",
      age: "",
      gender: "",
      phone: "",
      department: "",
      priority: "",
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-blue-700">
        Register New Patient
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Patient Name */}
        <div>
          <label className="block font-semibold mb-2">
            Patient Name
          </label>

          <input
            type="text"
            name="name"
            value={patient.name}
            onChange={handleChange}
            placeholder="Enter patient name"
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        {/* Age */}
        <div>
          <label className="block font-semibold mb-2">
            Age
          </label>

          <input
            type="number"
            name="age"
            value={patient.age}
            onChange={handleChange}
            placeholder="Enter age"
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        {/* Gender */}
        <div>
          <label className="block font-semibold mb-2">
            Gender
          </label>

          <select
            name="gender"
            value={patient.gender}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        {/* Phone */}
        <div>
          <label className="block font-semibold mb-2">
            Phone Number
          </label>

          <input
            type="tel"
            name="phone"
            value={patient.phone}
            onChange={handleChange}
            placeholder="9876543210"
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        {/* Department */}
        <div>
          <label className="block font-semibold mb-2">
            Department
          </label>

          <select
            name="department"
            value={patient.department}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          >
            <option value="">Select Department</option>
            <option>Cardiology</option>
            <option>Neurology</option>
            <option>Orthopedics</option>
            <option>General Medicine</option>
            <option>Pediatrics</option>
          </select>
        </div>

        {/* Priority */}
        <div>
          <label className="block font-semibold mb-2">
            Priority
          </label>

          <select
            name="priority"
            value={patient.priority}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          >
            <option value="">Select Priority</option>
            <option>Normal</option>
            <option>Emergency</option>
          </select>
        </div>

        {/* Button */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg"
          >
            Register Patient
          </button>
        </div>
      </form>
    </div>
  );
}

export default PatientForm;