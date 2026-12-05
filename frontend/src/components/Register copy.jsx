import { useState } from "react";
import { useNavigate, Link } from "react-router";
import axios from "axios";
import { useAuth } from "../context/AuthContext"; // Adjust path to match your Login.jsx
// import { register } from "../../../backend/src/controllers/authController";
const { register } = useAuth();

const Register = () => {
  const [formData, setFormData] = useState({
    // username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  // Destructure whatever auth setter/method your AuthContext provides (e.g., login or setUser)
  const { login } = useAuth() || {}; 

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match.");
    }

    setLoading(true);
    try {
      await register(formData.email, formData.password)
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
    try {
      // Adjust the URL and payload keys to match your Express register route
      // const response = await axios.post(
      //   "http://localhost:5000/api/auth/register",
      //   {
      //   //   username: formData.username,
      //     email: formData.email,
      //     password: formData.password,
      //   },
      //   {
      //     withCredentials: true, // Required if your backend sets an HTTP-only cookie on signup
      //   }
      // );
       
      
      // If your backend logs the user in immediately upon registration:
      if (login && response.data) {
        login(response.data);
      }

      navigate("/"); // Redirect to home/dashboard (or "/login" if they must sign in manually)
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
      console.log("Registration error", err)
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-base-200 px-4 text-center">
      <div className="w-full max-w-md rounded-lg bg-base-100 p-8 shadow-md">
        <h2 className="mb-6 text-center text-2xl font-bold">Create an Account</h2>

        {error && (
          <div className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              className="input input-bordered w-full"
            />
          </div> */}

          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="input input-bordered w-full text-center"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="input input-bordered w-full text-center"
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium"
              htmlFor="confirmPassword"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              className="input input-bordered w-full text-center"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full"
          >
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="link link-primary">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;