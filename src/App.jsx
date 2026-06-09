import { Routes, Route } from "react-router-dom"

import LandingPage from "./pages/LandingPage"
import Dashboard from "./pages/Dashboard"
import Services from "./pages/Services"
import Stylist from "./pages/Stylist"
import Schedule from "./pages/Schedule"
import Payment from "./pages/Payment"
import Success from "./pages/Success"
import History from "./pages/History"
import Profile from "./pages/Profile"
import LoginEmail from "./pages/LoginEmail"

import AdminLogin from "./pages/AdminLogin"
import AdminDashboard from "./pages/AdminDashboard"

function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={<LandingPage />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/services"
        element={<Services />}
      />

      <Route
        path="/stylist"
        element={<Stylist />}
      />

      <Route
        path="/schedule"
        element={<Schedule />}
      />

      <Route
        path="/payment"
        element={<Payment />}
      />

      <Route
        path="/success"
        element={<Success />}
      />

      <Route
        path="/history"
        element={<History />}
      />

      <Route
        path="/profile"
        element={<Profile />}
      />

      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      <Route
        path="/admin/dashboard"
        element={<AdminDashboard />}
      />

      <Route
  path="/login-email"
  element={<LoginEmail />}
/>

  
    </Routes>
  )
}

export default App