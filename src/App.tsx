import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Employees from "./pages/Employees";
import EmployeeDetails from "./pages/EmployeeDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Employees List */}
        <Route path="/employees" element={<Employees />} />

        {/* Employee Details */}
        <Route path="/employees/:id" element={<EmployeeDetails />} />

        {/* Fallback for invalid routes */}
        <Route path="*" element={<h2 style={{ padding: 20 }}>404 — Page Not Found</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
