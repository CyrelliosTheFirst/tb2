import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      // alert("Logged in successfully!");
      console.log("Logged in successfully!")
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div>
        <form className="flex flex-col gap-3 items-center" onSubmit={handleSubmit}>
            <h2 className="text-xl font-bold">Sign In</h2>
            {error && <p className="text-red-500 text-sm">{error}</p>}

            <input className="input input-bordered"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                />

            <input className="input input-bordered"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                />

            <button className="btn btn-primary" type="submit">Log In</button>
        </form>
        <div className="flex flex-col items-center">
            <Link className="btn btn-accent mt-20 max-w-sm" to="/register">
                Register
            </Link>
        </div>
    </div>
  );
}