function PatientTable() {
  const patients = [
    {
      id: "P001",
      name: "Rahul",
      age: 24,
      department: "Cardiology",
      priority: "Normal",
    },
    {
      id: "P002",
      name: "Meena",
      age: 31,
      department: "Neurology",
      priority: "Emergency",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-blue-700">
        Patient List
      </h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-blue-700 text-white">
            <th className="p-3">ID</th>
            <th className="p-3">Name</th>
            <th className="p-3">Age</th>
            <th className="p-3">Department</th>
            <th className="p-3">Priority</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id} className="border-b text-center">
              <td className="p-3">{patient.id}</td>
              <td className="p-3">{patient.name}</td>
              <td className="p-3">{patient.age}</td>
              <td className="p-3">{patient.department}</td>
              <td className="p-3">{patient.priority}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PatientTable;