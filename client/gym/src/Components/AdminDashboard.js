import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  getAdminMembers,
  deleteAdminMember,
  updateAdminMember,
} from "../Features/MemberSlice";

import "./FitnessFeed.css";

const AdminDashboard = () => {
  const dispatch = useDispatch();

  const admin = useSelector((state) => state.members?.user);
  const adminToken = useSelector((state) => state.members?.adminToken);
  const members = useSelector((state) => state.members?.adminMembers);
  const isLoading = useSelector((state) => state.members?.isLoading);
  const isError = useSelector((state) => state.members?.isError);

  // Edit Member State
  const [selectedMember, setSelectedMember] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  // Get All Members
  useEffect(() => {
    if (adminToken) {
      dispatch(getAdminMembers(adminToken));
    }
  }, [dispatch, adminToken]);

  // Delete Member
  const handleDelete = async (memberId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this member?",
    );

    if (!confirmDelete) return;

    try {
      await dispatch(
        deleteAdminMember({
          memberId: memberId,
          token: adminToken,
        }),
      ).unwrap();

      alert("Member deleted successfully!");
    } catch (error) {
      console.log("Delete Member Error:", error);
      alert("Failed to delete member. Please try again.");
    }
  };

  // Open Edit Form
  const handleEdit = (member) => {
    setSelectedMember(member);
    setEditName(member.name || "");
    setEditEmail(member.email || "");
  };

  // Cancel Edit
  const handleCancel = () => {
    setSelectedMember(null);
    setEditName("");
    setEditEmail("");
  };

  // Update Member
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await dispatch(
        updateAdminMember({
          memberId: selectedMember._id,
          name: editName,
          email: editEmail,
          token: adminToken,
        }),
      ).unwrap();

      alert("Member updated successfully!");
      handleCancel();
    } catch (error) {
      console.log(
        "Update Member Error:",
        error.response?.data || error.message || error,
      );

      alert("Failed to update member. Please try again.");
    }
  };

  return (
    <div className="admin-dashboard">
      {/* Admin Header */}
      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome, {admin?.name || "Admin"}!</p>
        </div>
      </div>

      <div className="admin-content">
        <div className="admin-title">
          <h2>GymBuddy Management</h2>
          <p>Manage your GymBuddy platform from one place.</p>
        </div>

        {/* Dashboard Cards */}
        <div className="admin-cards">
          <div className="admin-card">
            <h3>Manage Members</h3>
            <p>Total Registered Members</p>
            <h2>{members?.length || 0}</h2>
          </div>

          <div className="admin-card">
            <h3>Manage Posts</h3>
            <p>View and manage fitness feed posts.</p>
          </div>

          <div className="admin-card">
            <h3>Dashboard Overview</h3>
            <p>View the platform management overview.</p>
          </div>
        </div>

        {/* Edit Member Form */}
        {selectedMember && (
          <div className="admin-edit-section">
            <h2>Edit Member</h2>

            <form onSubmit={handleUpdate}>
              <div className="admin-form-group">
                <label>Name</label>

                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Enter member name"
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Email</label>

                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  placeholder="Enter member email"
                  required
                />
              </div>

              <div className="admin-form-buttons">
                <button
                  type="submit"
                  className="admin-save-btn"
                  disabled={isLoading}
                >
                  {isLoading ? "Updating..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  className="admin-cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Registered Members */}
        <div className="admin-members-section">
          <h2>Registered Members</h2>

          {isLoading && <p>Loading members...</p>}

          {isError && (
            <p className="admin-error">
              Something went wrong. Please try again.
            </p>
          )}

          {!isLoading && !isError && members?.length === 0 && (
            <p>No members registered yet.</p>
          )}

          {!isLoading && !isError && members?.length > 0 && (
            <div className="admin-members-list">
              {members.map((member) => (
                <div className="admin-member-card" key={member._id}>
                  <div className="admin-member-info">
                    <h3>{member.name}</h3>
                    <p>{member.email}</p>
                  </div>

                  <div className="admin-member-actions">
                    <span className="admin-member-role">Member</span>

                    <button
                      type="button"
                      className="admin-edit-btn"
                      onClick={() => handleEdit(member)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="admin-delete-btn"
                      onClick={() => handleDelete(member._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
