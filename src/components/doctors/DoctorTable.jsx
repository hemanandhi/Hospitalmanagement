import React from "react";

function DoctorTable({ doctors }) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold mb-4">Doctors List</h2>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Department</th>
            <th className="border p-2">Specialization</th>
            <th className="border p-2">Experience</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((doctor, index) => (
            <tr key={index}>
              <td className="border p-2">{doctor.id}</td>
              <td className="border p-2">{doctor.name}</td>
              <td className="border p-2">{doctor.department}</td>
              <td className="border p-2">{doctor.specialization}</td>
              <td className="border p-2">{doctor.experience} Years</td>
              <td className="border p-2">{doctor.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DoctorTable;