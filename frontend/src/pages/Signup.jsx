
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Signup.css";
import { ImEye, ImEyeBlocked } from "react-icons/im";

// Backend API URL
const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
});

const Signup = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        try {
            setLoading(true);

            const res = await API.post(
                "/api/auth/signup",
                {
                    name: formData.fullName,
                    email: formData.email,
                    password: formData.password
                }
            );

            if (res.status === 200 || res.status === 201) {
                alert("Account created successfully!");
                navigate("/login");
            }

        } catch (err) {
            console.log("Signup Error:", err);
            console.log("Error Response:", err.response?.data);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Registration failed!"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signup-container">
            <div className="signup-card">

                <div className="signup-logo">
                    <h1>Krik<span>Buzz</span></h1>
                    <p>LIVE CRICKET EXPERIENCE</p>
                </div>

                <div className="signup-heading">
                    <h2>Create Account</h2>
                    <p>Join Krikbuzz and follow every moment.</p>
                </div>

                {error && (
                    <div className="signup-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="signup-input-group">
                        <label>Full Name</label>

                        <input
                            type="text"
                            name="fullName"
                            placeholder="Enter your full name"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="signup-input-group">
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

                    {/* Password */}
                    <div className="signup-input-group">
                        <label>Password</label>

                        <div className="password-wrapper">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Create a password"
                                value={formData.password}
                                onChange={handleChange}
                                minLength={8}
                                required
                            />

                            <span
                                className="password-eye"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword
                                    ? <ImEye />
                                    : <ImEyeBlocked />
                                }
                            </span>
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div className="signup-input-group">
                        <label>Confirm Password</label>

                        <div className="password-wrapper">
                            <input
                                type={showConfirm ? "text" : "password"}
                                name="confirmPassword"
                                placeholder="Confirm your password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                minLength={8}
                                required
                            />

                            <span
                                className="password-eye"
                                onClick={() =>
                                    setShowConfirm(!showConfirm)
                                }
                            >
                                {showConfirm
                                    ? <ImEye />
                                    : <ImEyeBlocked />
                                }
                            </span>
                        </div>
                    </div>

                    <button type="submit" disabled={loading}>
                        {loading
                            ? "Creating Account..."
                            : "Create Account"
                        }
                    </button>

                </form>

                <div className="signup-footer">
                    <p>
                        Already have an account?
                        <Link to="/login"> Login</Link>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Signup;
