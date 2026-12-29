
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Activity, Mail, Lock, User } from "lucide-react";
import { API_BASE_URL } from "../config/api";
import "./AuthPage.css";

const API = `${API_BASE_URL}/api/auth`;

const AuthPage = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

  try {
  const endpoint = isSignup ? "/signup" : "/login";

  const payload = isSignup
    ? form
    : {
        email: form.email,
        password: form.password
      };

  const { data } = await axios.post(
    `${API}${endpoint}`,
    payload
  );

  console.log("LOGIN RESPONSE:", data);

  const token = data.token || data.accessToken;

  if (!token) {
    setError("Login successful, but token was not received.");
    return;
  }

  localStorage.setItem("accessToken", token);

  if (data.user) {
    localStorage.setItem("user", JSON.stringify(data.user));
  }

 navigate("/dashboard", { replace: true });

} catch (err) {
  console.log("LOGIN ERROR:", err.response?.data || err);

  setError(
    err.response?.data?.message || "Authentication failed"
  );
} finally {
  setLoading(false);
}
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-brand">
          <div className="auth-logo">
            <Activity size={28} />
          </div>
          <h2>Krikbuzz<span>Live</span></h2>
          <p>CRICKET COMMUNITY</p>
        </div>

        <h1>{isSignup ? "Create Account" : "Welcome Back!"}</h1>

        <p className="auth-subtitle">
          {isSignup
            ? "Join the cricket community today."
            : "Login to continue to your dashboard."}
        </p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>

          {isSignup && (
            <div className="auth-input">
              <User size={18} />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="auth-input">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-input">
            <Lock size={18} />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              minLength={6}
              required
            />
          </div>

          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isSignup
                ? "Create Account"
                : "Login"}
          </button>

        </form>

        <div className="auth-switch">
          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setError("");
            }}
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default AuthPage;
