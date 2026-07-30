import { Link } from "react-router-dom";
import {
  FaHospital,
  FaUserInjured,
  FaUserMd,
  FaUsers,
  FaCalendarCheck,
  FaChartBar,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-blue-800 text-white">
      <div className="p-6 text-2xl font-bold border-b border-blue-700">
        🏥 Hospital CMS
      </div>

      <nav className="mt-6">
        <Link
          to="/"
          className="flex items-center gap-3 px-6 py-4 hover:bg-blue-700"
        >
          <FaHospital />
          Dashboard
        </Link>

        <Link
          to="/patients"
          className="flex items-center gap-3 px-6 py-4 hover:bg-blue-700"
        >
          <FaUserInjured />
          Patients
        </Link>

        <Link
          to="/doctors"
          className="flex items-center gap-3 px-6 py-4 hover:bg-blue-700"
        >
          <FaUserMd />
          Doctors
        </Link>

        <Link
          to="/queue"
          className="flex items-center gap-3 px-6 py-4 hover:bg-blue-700"
        >
          <FaUsers />
          Queue
        </Link>

        <Link
          to="/appointments"
          className="flex items-center gap-3 px-6 py-4 hover:bg-blue-700"
        >
          <FaCalendarCheck />
          Appointments
        </Link>

        <Link
          to="/analytics"
          className="flex items-center gap-3 px-6 py-4 hover:bg-blue-700"
        >
          <FaChartBar />
          Analytics
        </Link>
      </nav>
    </div>
  );
}

export default Sidebar;