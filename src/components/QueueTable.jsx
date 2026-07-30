function QueueTable() {
  const queue = [
    {
      token: "T001",
      patient: "Rahul",
      doctor: "Dr. Priya",
      status: "Waiting",
      waiting: "10 min",
    },
    {
      token: "T002",
      patient: "Meena",
      doctor: "Dr. Kumar",
      status: "In Consultation",
      waiting: "5 min",
    },
    {
      token: "T003",
      patient: "Arjun",
      doctor: "Dr. Ravi",
      status: "Completed",
      waiting: "0 min",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md mt-10 p-6">
      <h2 className="text-2xl font-bold mb-5">
        Live Patient Queue
      </h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-blue-700 text-white">
            <th className="p-3 text-left">Token</th>
            <th className="p-3 text-left">Patient</th>
            <th className="p-3 text-left">Doctor</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Waiting Time</th>
          </tr>
        </thead>

        <tbody>
          {queue.map((item, index) => (
            <tr
              key={index}
              className="border-b hover:bg-gray-100"
            >
              <td className="p-3">{item.token}</td>
              <td className="p-3">{item.patient}</td>
              <td className="p-3">{item.doctor}</td>
              <td className="p-3">{item.status}</td>
              <td className="p-3">{item.waiting}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default QueueTable;