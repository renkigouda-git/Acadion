import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import {
  getStudents,
  getTeachers,
} from "../../services/adminService";

import "./ManageUsers.css";

function ManageUsers() {

  const navigate = useNavigate();

  const [students, setStudents] =
    useState([]);

  const [teachers, setTeachers] =
    useState([]);

  useEffect(() => {

    fetchUsers();

  }, []);

  const fetchUsers = async () => {

    try {

      const studentData =
        await getStudents();

      const teacherData =
        await getTeachers();

      setStudents(studentData);

      setTeachers(teacherData);

    } catch (error) {

      toast.error(
        "Failed to load users"
      );
    }
  };

  return (
    <div className="manage-users-page">

      <button
        className="back-btn"
        onClick={() =>
          navigate("/admin/dashboard")
        }
      >
        ← Back To Dashboard
      </button>

      <div className="manage-users-header">

        <h1>Manage Users</h1>

        <p>
          View and manage approved
          students and teachers.
        </p>

      </div>

      {/* STUDENTS TABLE */}

      <div className="users-section">

        <h2>Students</h2>

        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>Name</th>

                <th>Email</th>

                <th>USN</th>

                <th>Semester</th>

                <th>Department</th>

                <th>Approved At</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {students.map((student) => (

                <tr key={student.email}>

                  <td>{student.name}</td>

                  <td>{student.email}</td>

                  <td>{student.usn}</td>

                  <td>{student.semester}</td>

                  <td>
                    {student.studentDepartment}
                  </td>

                  <td>
                    {
                      new Date(
                        student.approvedAt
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

                    <div className="action-btns">

                      <button
                        className="edit-btn"
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* TEACHERS TABLE */}

      <div className="users-section">

        <h2>Teachers</h2>

        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>Name</th>

                <th>Email</th>

                <th>Employee ID</th>

                <th>Designation</th>

                <th>Department</th>

                <th>Approved At</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {teachers.map((teacher) => (

                <tr key={teacher.email}>

                  <td>{teacher.name}</td>

                  <td>{teacher.email}</td>

                  <td>
                    {teacher.employeeId}
                  </td>

                  <td>
                    {teacher.designation}
                  </td>

                  <td>
                    {teacher.teacherDepartment}
                  </td>

                  <td>
                    {
                      new Date(
                        teacher.approvedAt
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

                    <div className="action-btns">

                      <button
                        className="edit-btn"
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default ManageUsers;