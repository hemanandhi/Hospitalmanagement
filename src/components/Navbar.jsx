import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <div className="bg-white shadow-md px-8 py-4 flex justify-between items-center rounded-lg">
      <div className="flex items-center gap-3 bg-gray-100 px-4 py-2 rounded-lg w-80">
        <FaSearch className="text-gray-500" />
        <input
          type="text"
          placeholder="Search patients, doctors..."
          className="bg-transparent outline-none w-full"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative">
          <FaBell className="text-2xl text-gray-700" />
          <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full text-xs px-2">
            3
          </span>
        </button>

        <div className="flex items-center gap-2">
          <FaUserCircle className="text-4xl text-blue-700" />
          <div>
            <h2 className="font-bold">Admin</h2>
            <p className="text-sm text-gray-500">Hospital Manager</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;