import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import {
  getPendingUsers,
  approveUser,
  rejectUser,
} from "../../services/adminService";

import "./PendingUsers.css";

function PendingUsers() {

  const navigate = useNavigate();

  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {

    try {

      const data =
        await getPendingUsers();

      setUsers(data);

    } catch (error) {

      toast.error(
        "Failed to load users"
      );

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchUsers();

  }, []);

  const handleApprove = async (
    email
  ) => {

    try {

      const response =
        await approveUser(email);

      toast.success(response);

      fetchUsers();

    } catch (error) {

      toast.error(
        "Approval Failed"
      );
    }
  };

  const handleReject = async (
    email
  ) => {

    try {

      const response =
        await rejectUser(email);

      toast.success(response);

      fetchUsers();

    } catch (error) {

      toast.error(
        "Reject Failed"
      );
    }
  };

  if (loading) {

    return (
      <div className="pending-loading">
        Loading Users...
      </div>
    );
  }

  return (
    <div className="pending-users-page">

      <button
        className="back-btn"
        onClick={() =>
          navigate("/admin/dashboard")
        }
      >
        ← Back To Dashboard
      </button>

      <div className="pending-users-header">

        <h1>Pending User Approvals</h1>

        <p>
          Approve or reject newly
          registered users.
        </p>

      </div>

      <div className="table-container">

        <table>

          <thead>

            <tr>

              <th>Name</th>

              <th>Email</th>

              <th>Role</th>

              <th>Department</th>

              <th>Details</th>

              <th>Registered At</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr key={user.email}>

                <td>{user.name}</td>

                <td>{user.email}</td>

                <td>{user.role}</td>

                <td>
                  {user.role === "STUDENT"
                    ? user.studentDepartment
                    : user.teacherDepartment}
                </td>

                <td>

                  {user.role === "STUDENT" ? (

                    <>
                      USN:
                      {" "}
                      {user.usn}
                      <br />

                      Semester:
                      {" "}
                      {user.semester}
                    </>

                  ) : (

                    <>
                      Employee ID:
                      {" "}
                      {user.employeeId}
                      <br />

                      Designation:
                      {" "}
                      {user.designation}
                    </>

                  )}

                </td>

                <td>
                  {
                    new Date(
                      user.createdAt
                    ).toLocaleString(
                      "en-IN",
                      {
                        timeZone:
                          "Asia/Kolkata",
                      }
                    )
                  }
                </td>

                <td>

                  <div className="pending-btns">

                    <button
                      className="approve-btn"
                      onClick={() =>
                        handleApprove(
                          user.email
                        )
                      }
                    >
                      Approve
                    </button>

                    <button
                      className="reject-btn"
                      onClick={() =>
                        handleReject(
                          user.email
                        )
                      }
                    >
                      Reject
                    </button>

                  </div>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default PendingUsers;