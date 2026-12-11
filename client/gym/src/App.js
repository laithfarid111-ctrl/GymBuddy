import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { useSelector } from "react-redux";

import FitnessFeed from "./Components/FitnessFeed";
import MemberSignIn from "./Components/MemberSignIn";
import AdminLogin from "./Components/AdminLogin";
import AdminDashboard from "./Components/AdminDashboard";
import MemberRegistration from "./Components/MemberRegistration";
import MemberProfile from "./Components/MemberProfile";
import GymNavigation from "./Components/GymNavigation";

import "./App.css";

const App = () => {
  // Get the logged-in user from Redux
  const user = useSelector((state) => state.members?.user);

  const email = user?.email;
  const role = user?.role;

  return (
    <Router>
      <GymNavigation />

      <Routes>
        {/* Member Login */}
        <Route
          path="/signin"
          element={
            email ? (
              <Navigate
                to={role === "admin" ? "/admin-dashboard" : "/"}
                replace
              />
            ) : (
              <MemberSignIn />
            )
          }
        />

        {/* Admin Login */}
        <Route
          path="/admin-login"
          element={
            email ? (
              <Navigate
                to={role === "admin" ? "/admin-dashboard" : "/"}
                replace
              />
            ) : (
              <AdminLogin />
            )
          }
        />

        {/* Member Registration */}
        <Route path="/join" element={<MemberRegistration />} />

        {/* Member Home Page */}
        <Route
          path="/"
          element={
            !email ? (
              <Navigate to="/signin" replace />
            ) : role === "admin" ? (
              <Navigate to="/admin-dashboard" replace />
            ) : (
              <FitnessFeed />
            )
          }
        />

        {/* Member Profile */}
        <Route
          path="/member-profile"
          element={
            email && role !== "admin" ? (
              <MemberProfile />
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin-dashboard"
          element={
            email && role === "admin" ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/admin-login" replace />
            )
          }
        />

        {/* Unknown Page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
