import { useNavigate } from "react-router-dom";

import "./TeacherDashboard.css";

function TeacherDashboard() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.clear();

    navigate("/login");
  };

  return (

    <div className="teacher-dashboard-page">

      <div className="teacher-topbar">

        <div
          className="teacher-logo"
          onClick={() => navigate("/")}
        >
          Acadion
        </div>

        <div className="teacher-navbar">

          <button
            onClick={() => navigate("/")}
          >
            Home
          </button>

          <button
            onClick={() =>
              navigate("/teacher/dashboard")
            }
          >
            Dashboard
          </button>

        </div>

        <div className="teacher-right">

          <div className="teacher-profile">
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

      <div className="teacher-hero">

        <h1>
          Teacher Dashboard
        </h1>

        <p>
          Upload papers, evaluate
          answers and analyze
          student performance.
        </p>

      </div>

     <div className="teacher-grid">

  <div
    className="teacher-card"
    onClick={() =>
      navigate("/teacher/manage-papers")
    }
  >

    <h2>
      Manage Papers
    </h2>

    <p>
      Create, upload and manage
      question papers.
    </p>

  </div>

  <div
    className="teacher-card"
    onClick={() =>
      navigate("/teacher/evaluate")
    }
  >

    <h2>
      Evaluate Responses
    </h2>

    <p>
      Check student answers,
      give marks and feedback.
    </p>

  </div>

  <div
    className="teacher-card"
    onClick={() =>
      navigate("/teacher/analytics")
    }
  >

    <h2>
      Teacher Analytics
    </h2>

    <p>
      Analyze weak topics,
      difficult questions and
      performance reports.
    </p>

  </div>

  <div
    className="teacher-card"
    onClick={() =>
      navigate("/teacher/manual-marks")
    }
  >

    <h2>
      Manual Marks Entry
    </h2>

    <p>
      Enter marks manually for
      offline written exams.
    </p>

  </div>

</div>

    </div>
  );
}

export default TeacherDashboard;