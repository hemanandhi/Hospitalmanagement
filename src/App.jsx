import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Doctors from "./pages/Doctors";

// Temporary pages
import Queue from "./pages/Queue";
import Appointments from "./pages/Appointments";
import Analytics from "./pages/Analytics";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/patients" element={<Patients />} />
      <Route path="/doctors" element={<Doctors />} />
      <Route path="/queue" element={<Queue />} />
      <Route path="/appointments" element={<Appointments />} />
      <Route path="/analytics" element={<Analytics />} />
    </Routes>
  );
}

export default App;