import React from "react";
import { useState } from "react";
import { LoginScreen, UserRole } from "../components/LoginScreen";
import { AdminDashboard } from "../components/AdminDashboard";
import { ProfessionalDashboard } from "../components/ProfessionalDashboard";
import { PatientDashboard } from "../components/PatientDashboard";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>("professional");

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole("professional");
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // Render appropriate dashboard based on user role
  switch (userRole) {
    case "admin":
      return <AdminDashboard onLogout={handleLogout} />;
    case "professional":
      return <ProfessionalDashboard onLogout={handleLogout} />;
    case "patient":
      return <PatientDashboard onLogout={handleLogout} />;
    default:
      return <ProfessionalDashboard onLogout={handleLogout} />;
  }
}
