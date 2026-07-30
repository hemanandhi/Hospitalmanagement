import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import QueueTable from "../components/QueueTable";

function Dashboard() {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 bg-gray-100 min-h-screen p-8">
        {/* Navbar */}
        <Navbar />

        {/* Dashboard Heading */}
        <div className="mt-8">
          <h1 className="text-4xl font-bold text-blue-700">
            Hospital Crowd Management Dashboard
          </h1>

          <p className="text-gray-600 mt-2">
            Welcome to the Hospital Crowd Management System.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <StatCard
            title="Total Patients"
            value="245"
            color="border-blue-600"
          />

          <StatCard
            title="Doctors Available"
            value="18"
            color="border-green-600"
          />

          <StatCard
            title="Waiting Queue"
            value="34"
            color="border-yellow-500"
          />

          <StatCard
            title="Emergency Cases"
            value="5"
            color="border-red-600"
          />
        </div>

        {/* Live Queue Table */}
        <QueueTable />
      </div>
    </div>
  );
}

export default Dashboard;