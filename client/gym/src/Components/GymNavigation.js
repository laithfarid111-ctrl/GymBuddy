import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaHome, FaUserAlt, FaSignOutAlt, FaUserShield } from "react-icons/fa";
import { logoutMember } from "../Features/MemberSlice";

const GymNavigation = () => {
  const user = useSelector((state) => state.members?.user);

  const email = user?.email;
  const role = user?.role;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutMember());

    if (role === "admin") {
      navigate("/admin-login");
    } else {
      navigate("/signin");
    }
  };

  return (
    <nav className="gym-navigation">
      <div className="gym-logo">
        <h2>GymBuddy</h2>
      </div>

      <div className="gym-links">
        {email ? (
          role === "admin" ? (
            <>
              <Link to="/admin-dashboard" title="Admin Dashboard">
                <FaUserShield className="nav-icon" />
                <span>Admin Dashboard</span>
              </Link>

              <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
                title="Logout"
              >
                <FaSignOutAlt className="nav-icon" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/" title="Fitness Feed">
                <FaHome className="nav-icon" />
                <span>Fitness Feed</span>
              </Link>

              <Link to="/member-profile" title="My Profile">
                <FaUserAlt className="nav-icon" />
                <span>My Profile</span>
              </Link>

              <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
                title="Logout"
              >
                <FaSignOutAlt className="nav-icon" />
                <span>Logout</span>
              </button>
            </>
          )
        ) : (
          <>
            <Link to="/signin" title="Sign In">
              <FaUserAlt className="nav-icon" />
              <span>Sign In</span>
            </Link>

            <Link to="/join" title="Join Us">
              <FaUserAlt className="nav-icon" />
              <span>Join Us</span>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default GymNavigation;
