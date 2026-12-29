
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
    Activity,
    ArrowRight,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    Radio,
    ShieldCheck,
    Trophy,
    Users
} from "lucide-react";
import { API_BASE_URL } from "../config/api";
import "./Login.css";

// Backend API Configuration
const API = axios.create({
    baseURL: API_BASE_URL,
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
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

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
                // Save token
                localStorage.setItem(
                    "accessToken",
                    res.data.token
                );

                // Save user data
                localStorage.setItem(
                    "user",
                    JSON.stringify(res.data.user)
                );

                // Login successful
                navigate("/");
            } else {
                setError(
                    res.data.message || "Login failed"
                );
            }

        } catch (err) {
            console.error("Login Error:", err);
            console.error("Error Response:", err.response?.data);
            console.error("Status Code:", err.response?.status);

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
            <div className="login-shell">
                <section className="login-showcase" aria-label="Krikbuzz Live highlights">
                    <div className="showcase-glow showcase-glow-one" />
                    <div className="showcase-glow showcase-glow-two" />

                    <Link className="showcase-brand" to="/" aria-label="Krikbuzz Live home">
                        <span className="showcase-brand-icon"><Activity size={24} /></span>
                        <span>Krik<span>buzz</span></span>
                        <b>Live</b>
                    </Link>

                    <div className="showcase-copy">
                        <div className="live-status"><Radio size={13} /> LIVE NOW</div>
                        <h1>Feel every ball.<br />Live the <em>game.</em></h1>
                        <p>Follow matches, predictions and the cricket community in one place.</p>
                    </div>

                    <div className="live-match-card">
                        <div className="match-card-header">
                            <span><i /> 2nd T20 · Live</span>
                            <small>IND vs AUS</small>
                        </div>
                        <div className="match-teams">
                            <div className="match-team">
                                <span className="team-flag">🇮🇳</span>
                                <div><small>INDIA</small><strong>186/4</strong></div>
                            </div>
                            <div className="match-over"><b>18.2</b><small>OVERS</small></div>
                            <div className="match-team match-team-away">
                                <div><small>AUSTRALIA</small><strong>164/6</strong></div>
                                <span className="team-flag">🇦🇺</span>
                            </div>
                        </div>
                        <div className="match-progress"><span /></div>
                        <p>India need 12 runs from 10 balls</p>
                    </div>

                    <div className="showcase-stats">
                        <div><Users size={18} /><span><strong>24K+</strong><small>Fans online</small></span></div>
                        <div><Trophy size={18} /><span><strong>12K</strong><small>Predictions</small></span></div>
                    </div>
                </section>

                <main className="login-panel">
                    <div className="login-mobile-brand">
                        <span><Activity size={21} /></span>
                        <strong>Krik<span>buzz</span> <small>Live</small></strong>
                    </div>

                    <div className="login-card">
                        <div className="login-heading">
                            <span className="welcome-icon"><LockKeyhole size={19} /></span>
                            <div>
                                <p>MEMBER ACCESS</p>
                                <h2>Welcome back</h2>
                            </div>
                        </div>
                        <p className="login-subtitle">Sign in to continue your cricket journey.</p>

                        {error && <div className="login-error" role="alert">{error}</div>}

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="login-email">Email address</label>
                                <div className="login-input-wrap">
                                    <Mail size={18} />
                                    <input
                                        id="login-email"
                                        type="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        autoComplete="email"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="login-password">Password</label>
                                <div className="login-input-wrap">
                                    <LockKeyhole size={18} />
                                    <input
                                        id="login-password"
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        autoComplete="current-password"
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div className="login-options">
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                    />
                                    <span>Remember me</span>
                                </label>
                                <button type="button" className="forgot-button">Forgot password?</button>
                            </div>

                            <button type="submit" className="login-button" disabled={loading}>
                                <span>{loading ? "Signing in..." : "Sign in to Krikbuzz"}</span>
                                {!loading && <ArrowRight size={18} />}
                            </button>
                        </form>

                        <div className="login-divider"><span>NEW TO KRIKBUZZ?</span></div>

                        <Link to="/signup" className="create-account-button">
                            Create an account
                        </Link>

                        <div className="secure-note">
                            <ShieldCheck size={14} />
                            <span>Secure, encrypted login</span>
                        </div>
                    </div>

                    <p className="login-copyright">© 2026 Krikbuzz Live. All rights reserved.</p>
                </main>
            </div>
        </div>
    );
};

export default Login;
