import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import "../styles/auth.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { email, password } = formData;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", formData);

      localStorage.setItem("token", res.data.token);

      alert("Login Successful!");

      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="page-bg d-flex justify-content-center align-items-center">

      <div className="glass-card" style={{width:"430px"}}>

        <h2 className="text-center page-title mb-4">
          📚 Welcome Back
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="fw-bold">
              Email
            </label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              name="email"
              value={email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label className="fw-bold">
              Password
            </label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              name="password"
              value={password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            className="btn btn-primary w-100"
            type="submit"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-4">

          Don't have an account?

          <Link
            to="/register"
            className="text-decoration-none ms-2 fw-bold"
          >
            Register
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;