import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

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

            const res = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/auth/login`,
                formData
            );

            if (res.data.success) {
                const token =
                    res.data.accessToken || res.data.token;

                if (token) {
                    localStorage.setItem("accessToken", token);
                }

                navigate("/");
            } else {
                setError(res.data.message || "Login failed");
            }
        } catch (err) {
             console.log("Login Error:", err);
    console.log("Error Response:", err.response?.data);
    console.log("Status Code:", err.response?.status);
            setError(
                err.response?.data?.message || "Invalid email or password"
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
                    <h1>Krik<span>buzz</span></h1>
                    <p>Your Cricket. Your Passion. Live.</p>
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

                        <div className="login-options">
                            <label>
                                <input type="checkbox" />
                                Remember me
                            </label>
                        </div>

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login Now"}
                        </button>

                    </form>

                    <div className="login-footer">
                        Don't have an account?
                        <Link to="/signup"> Create Account</Link>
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