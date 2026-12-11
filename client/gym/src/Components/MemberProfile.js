import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FaUserCircle, FaEdit, FaTimes } from "react-icons/fa";
import { updateMemberProfile } from "../Features/MemberSlice";
import Location from "./Location";

const MemberProfile = () => {
  const user = useSelector((state) => state.members?.user || {});
  const dispatch = useDispatch();

  const [showEditForm, setShowEditForm] = useState(false);
  const [name, setName] = useState(user.name || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const [previewImage, setPreviewImage] = useState("");

  useEffect(() => {
    setName(user.name || "");
  }, [user.name]);

  // Preview selected profile picture
  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      if (!file.type.startsWith("image/")) {
        alert("Please select an image file!");
        return;
      }

      setProfilePic(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  // Update Profile
  const handleUpdate = async (event) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      await dispatch(
        updateMemberProfile({
          email: user.email,
          name: name,
          password: password,
          profilePic: profilePic,
        }),
      ).unwrap();

      alert("Profile updated successfully!");

      setPassword("");
      setConfirmPassword("");
      setProfilePic(null);
      setPreviewImage("");
      setShowEditForm(false);
    } catch (error) {
      alert("Profile update failed!");
    }
  };

  return (
    <div className="member-profile-container">
      <div className="profile-card">
        <div className="profile-image-container">
          {previewImage || user.profilePic ? (
            <img
              src={
                previewImage ||
                `http://localhost:3001/uploads/${user.profilePic}`
              }
              alt="Member Profile"
              className="profile-image"
            />
          ) : (
            <FaUserCircle className="default-profile-image" />
          )}
        </div>

        <h1>My GymBuddy Profile</h1>
        <h2>Member Information</h2>

        <div className="profile-information">
          <p>
            <strong>Name:</strong> {user.name || "Name not available"}
          </p>

          <p>
            <strong>Email:</strong> {user.email || "Email not available"}
          </p>
        </div>

        {/* Location Information */}
        <div className="profile-location">
          <h2>Location Information</h2>
          <Location />
        </div>

        {!showEditForm && (
          <button
            className="update-profile-button"
            onClick={() => setShowEditForm(true)}
          >
            <FaEdit /> Edit Profile
          </button>
        )}

        {showEditForm && (
          <div className="edit-profile-section">
            <div className="edit-profile-header">
              <h2>Update Profile</h2>

              <button
                type="button"
                className="close-edit-button"
                onClick={() => setShowEditForm(false)}
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleUpdate}>
              <div className="profile-form-group">
                <label>Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="profile-form-group">
                <label>Email</label>
                <input type="email" value={user.email || ""} readOnly />
              </div>

              <div className="profile-form-group">
                <label>Profile Picture</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </div>

              <div className="profile-form-group">
                <label>New Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password"
                />
              </div>

              <div className="profile-form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                />
              </div>

              <div className="edit-profile-actions">
                <button type="submit" className="save-profile-button">
                  Save Changes
                </button>

                <button
                  type="button"
                  className="cancel-profile-button"
                  onClick={() => setShowEditForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default MemberProfile;
