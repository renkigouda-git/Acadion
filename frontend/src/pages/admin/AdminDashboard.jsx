import { useNavigate } from "react-router-dom";

import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();

    navigate("/login");
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-topbar">
        <div
          className="admin-logo"
          onClick={() => navigate("/")}
        >
          Acadion
        </div>

        <div className="admin-right">
          <div className="admin-profile">
            ADMIN
          </div>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>

      <button
        className="back-btn"
        onClick={() => navigate("/")}
      >
        ← Back To Home
      </button>

      <div className="admin-hero">
        <h1>Admin Dashboard</h1>

        <p>
          Manage approvals, users,
          analytics and entire Acadion
          platform.
        </p>
      </div>

      <div className="dashboard-grid">
        <div
          className="dashboard-card"
          onClick={() =>
            navigate("/admin/pending-users")
          }
        >
          <h2>Pending Users</h2>

          <p>
            View all newly registered
            accounts waiting for approval.
          </p>
        </div>

        <div
  className="dashboard-card"
  onClick={() =>
    navigate("/admin/manage-users")
  }
>
  <h2>Manage Users</h2>

  <p>
    Approve teachers and students,
    manage user records and access.
  </p>
</div>

        <div className="dashboard-card">
          <h2>Analytics</h2>

          <p>
            Monitor platform activity and
            performance reports.
          </p>
        </div>

        <div className="dashboard-card">
          <h2>Departments</h2>

          <p>
            Manage department data,
            semesters and academic sections.
          </p>
        </div>

        <div className="dashboard-card">
          <h2>Students</h2>

          <p>
            View student information,
            semester details and profiles.
          </p>
        </div>

        <div className="dashboard-card">
          <h2>Teachers</h2>

          <p>
            Manage teachers, subjects and
            academic activities.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;