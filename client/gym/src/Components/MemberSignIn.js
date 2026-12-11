import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginMember } from "../Features/MemberSlice";

const MemberSignIn = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLoading = useSelector((state) => state.members.isLoading);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await dispatch(
        loginMember({
          email: email,
          password: password,
        }),
      ).unwrap();

      alert("Login successful!");
      navigate("/");
    } catch (error) {
      console.log("Login Error:", error);
      alert(
        error.response?.data?.error ||
          "Invalid email or password. Please try again.",
      );
    }
  };

  return (
    <div className="member-sign-in">
      <h1>Welcome Back!</h1>
      <p>Sign in to your GymBuddy account.</p>

      <form onSubmit={handleLogin}>
        <div>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Logging in..." : "Sign In"}
        </button>
      </form>

      <p>
        Are you an admin? <Link to="/admin-login">Admin Login</Link>
      </p>
    </div>
  );
};

export default MemberSignIn;
