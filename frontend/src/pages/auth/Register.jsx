import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

import { registerUser } from "../../services/authService";

import "./Register.css";
import registerImage from "../../assets/register-illustration.png";
function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "STUDENT",
    usn: "",
    semester: "",
    studentDepartment: "",

    employeeId: "",
    designation: "",
    teacherDepartment: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await registerUser(formData);

      toast.success(response);

      localStorage.setItem(
        "otpEmail",
        formData.email
      );
      setTimeout(() => {
        navigate("/verify-otp");
      }, 1500);
    } catch (error) {
      toast.error(
        error.response?.data || "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <Toaster position="top-right" />

      <div className="register-card">
      
<div className="register-left">
  <img
    src={registerImage}
    alt="Acadion"
    className="register-image"
  />

  
</div>

        <div className="register-right">
          <h2>Create Account</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
            />
             <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="STUDENT">
                Student
              </option>

              <option value="TEACHER">
                Teacher
              </option>
            </select>
            {formData.role === "STUDENT" && (
              <>
                <input
                  type="text"
                  name="usn"
                  placeholder="USN"
                  onChange={handleChange}
                  required
                />

                <input
                  type="number"
                  name="semester"
                  placeholder="Semester"
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="studentDepartment"
                  placeholder="Department"
                  onChange={handleChange}
                  required
                />
              </>
            )}

            {formData.role === "TEACHER" && (
              <>
                <input
                  type="text"
                  name="employeeId"
                  placeholder="Employee ID"
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="designation"
                  placeholder="Designation"
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="teacherDepartment"
                  placeholder="Department"
                  onChange={handleChange}
                  required
                />
              </>
            )}
            <button type="submit">
              {loading ? "Creating Account..." : "Register"}
            </button>
          </form>

          <p className="register-login-text">
            Already have an account?

            <Link to="/login">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;

