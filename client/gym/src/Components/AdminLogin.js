import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { adminLogin } from "../Features/MemberSlice";

const AdminLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLoading = useSelector((state) => state.members.isLoading);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Handle Admin Login
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const result = await dispatch(
        adminLogin({
          email: email,
          password: password,
        }),
      ).unwrap();

      if (result.user.role === "admin") {
        alert("Admin login successful!");
        navigate("/admin-dashboard");
      } else {
        alert("Access denied. Admin account required.");
      }
    } catch (error) {
      console.log("Admin Login Error:", error);
      alert("Invalid admin email or password. Please try again.");
    }
  };

  return (
    <div className="member-sign-in">
      <h1>Admin Login</h1>
      <p>Sign in to manage your GymBuddy platform.</p>

      <form onSubmit={handleLogin}>
        <div>
          <label>Admin Email Address</label>
          <input
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Logging in..." : "Admin Sign In"}
        </button>
      </form>

      <p>
        <Link to="/signin">Back to Member Login</Link>
      </p>
    </div>
  );
};

export default AdminLogin;
