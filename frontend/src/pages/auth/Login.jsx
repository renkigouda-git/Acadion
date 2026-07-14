
import { useContext, useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import toast, { Toaster } from "react-hot-toast";

import { jwtDecode } from "jwt-decode";

import { loginUser } from "../../services/authService";

import { AuthContext } from "../../context/AuthContext";

import loginImage from "../../assets/login-image.png";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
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

      const token = await loginUser(formData);

      const decoded = jwtDecode(token);

      const role = decoded.role;

      localStorage.setItem(
  "name",
  decoded.name || "User"
);

localStorage.setItem(
  "token",
  token
);
localStorage.setItem(
  "usn",
  decoded.usn || ""
);

localStorage.setItem(
  "semester",
  decoded.semester || ""
);

localStorage.setItem(
  "department",
  decoded.studentDepartment || ""
);
login(token, role);

      toast.success("Login Successful");

      setTimeout(() => {
        if (role === "ADMIN") {
          navigate("/admin/dashboard");
        } else if (role === "STUDENT") {
          navigate("/student/dashboard");
        } else {
          navigate("/teacher/dashboard");
        }
      }, 1500);
   } catch (error) {

  const errorMessage =
    error.response?.data;

  if (
    errorMessage?.includes("approval")
  ) {

    toast.error(
      "Wait for admin approval before login."
    );

  } else if (
    errorMessage?.includes("not found")
  ) {

    toast.error(
      "Account not found. Please register first."
    );

  } else {

    toast.error(
  error.response?.data?.message ||
  error.response?.data ||
  "Login Failed"
);

  }

} finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <Toaster position="top-right" />

      <div className="login-card">

        <div className="login-left">
          <img
            src={loginImage}
            alt="Acadion"
            className="login-image"
          />
        </div>

        <div className="login-right">

          <h1>Acadion</h1>

          <p>Welcome Back</p>
          
          <form onSubmit={handleSubmit}>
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

            <button type="submit">
              {loading
                ? "Logging In..."
                : "Login"}
            </button>
          </form>

          <div className="login-footer">
            <span>
              Don't have an account?
            </span>

            <Link to="/register">
              Register
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
