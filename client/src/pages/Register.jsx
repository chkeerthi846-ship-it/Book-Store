import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import "../styles/auth.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    password: "",
  });

  const { name, email, phone, age, gender, password } = formData;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", formData);

      alert("Registration Successful!");

      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="page-bg d-flex justify-content-center align-items-center">

      <div className="glass-card" style={{ width: "500px" }}>

        <h2 className="text-center page-title mb-4">
          📚 Create Account
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="fw-bold">Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter Full Name"
              name="name"
              value={name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="fw-bold">Email</label>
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

          <div className="mb-3">
            <label className="fw-bold">Phone Number</label>
            <input
              type="tel"
              className="form-control"
              placeholder="Enter Phone Number"
              name="phone"
              value={phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="fw-bold">Age</label>
              <input
                type="number"
                className="form-control"
                placeholder="Age"
                name="age"
                value={age}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="fw-bold">Gender</label>

              <select
                className="form-select"
                name="gender"
                value={gender}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>

            </div>

          </div>

          <div className="mb-4">
            <label className="fw-bold">Password</label>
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
            type="submit"
            className="btn btn-success w-100"
          >
            Register
          </button>

        </form>

        <p className="text-center mt-4">

          Already have an account?

          <Link
            to="/login"
            className="text-decoration-none fw-bold ms-2"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Register;