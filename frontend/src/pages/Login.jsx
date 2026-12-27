
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

// Backend API Configuration
const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

const Login = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            const res = await API.post(
                "/api/auth/login",
                formData
            );

            if (res.data.success) {

                const token =
                    res.data.accessToken || res.data.token;

                if (token) {
                    localStorage.setItem("accessToken", token);
                }

                // Save user data if returned by backend
                if (res.data.user) {
                    localStorage.setItem(
                        "user",
                        JSON.stringify(res.data.user)
                    );
                }

                // Login successful
                navigate("/");

            } else {
                setError(
                    res.data.message || "Login failed"
                );
            }

        } catch (err) {
            console.error("Login Error:", err);
            console.error(
                "Error Response:",
                err.response?.data
            );

            console.error(
                "Status Code:",
                err.response?.status
            );

            setError(
                err.response?.data?.message ||
                "Login failed. Please check your email and password."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">

                <div className="login-brand">
                    <div className="login-logo">🏏</div>

                    <h1>
                        Krik<span>buzz</span>
                    </h1>

                    <p>
                        Your Cricket. Your Passion. Live.
                    </p>
                </div>

                <div className="login-card">

                    <h2>Welcome Back!</h2>

                    <p className="login-subtitle">
                        Login to continue to Krikbuzz Live
                    </p>

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label>Email Address</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading
                                ? "Logging in..."
                                : "Login Now"
                            }
                        </button>

                    </form>

                    <div className="login-footer">
                        Don't have an account?

                        <Link to="/signup">
                            {" "}Create Account
                        </Link>
                    </div>

                </div>

                <p className="login-copyright">
                    © 2026 Krikbuzz Live. All rights reserved.
                </p>

            </div>
        </div>
    );
};

export default Login;
