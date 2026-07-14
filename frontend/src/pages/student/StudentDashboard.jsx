import { useNavigate } from "react-router-dom";

import "./StudentDashboard.css";

function StudentDashboard() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.clear();

    navigate("/login");
  };

  return (

    <div className="student-dashboard-page">

      <div className="student-topbar">

        <div
          className="student-logo"
          onClick={() => navigate("/")}
        >
          Acadion
        </div>

        <div className="student-right">

          <div className="student-profile">

            Hi,
            {" "}
            {localStorage.getItem("name")}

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

      <div className="student-hero">

        <h1>
          Student Dashboard
        </h1>

        <p>
          Attend exams, view results,
          track predictions and monitor
          academic performance.
        </p>

      </div>

      <div className="student-grid">

        <div
          className="student-card"
          onClick={() =>
            navigate("/student/exams")
          }
        >

          <h2>
            Available Exams
          </h2>

          <p>
            View all uploaded exams
            available for students.
          </p>

        </div>

        <div
          className="student-card"
          onClick={() =>
            navigate("/student/results")
          }
        >

          <h2>
            My Results
          </h2>

          <p>
            View evaluated marks,
            teacher feedback and scores.
          </p>

        </div>

        <div
          className="student-card"
          onClick={() =>
            navigate("/student/performance")
          }
        >

          <h2>
            Performance Analytics
          </h2>

          <p>
            Analyze trends, risk levels
            and prediction reports.
          </p>

        </div>

      </div>

    </div>
  );
}

export default StudentDashboard;