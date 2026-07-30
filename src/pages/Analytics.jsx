import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Analytics() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h1 className="text-3xl font-bold">
            Analytics Dashboard
          </h1>

          <p className="mt-4 text-gray-600">
            Analytics Module Coming Soon...
          </p>
        </div>
      </div>
    </div>
  );
}

export default Analytics;