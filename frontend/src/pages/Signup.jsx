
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
    User,
    Users
} from "lucide-react";
import { API_BASE_URL } from "../config/api";
import "./Signup.css";

// Backend API URL
const API = axios.create({
    baseURL: API_BASE_URL,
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
    const [acceptedTerms, setAcceptedTerms] = useState(false);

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

        if (!acceptedTerms) {
            setError("Please accept the Terms and Privacy Policy.");
            return;
        }

        try {
            setLoading(true);

            const res = await API.post(
                "/api/auth/signup",
                {
                    name: formData.fullName,
                    email: formData.email,
                    password: formData.password,
                    confirmPassword: formData.confirmPassword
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
            <div className="signup-shell">
                <section className="signup-showcase" aria-label="Krikbuzz community highlights">
                    <div className="signup-glow signup-glow-one" />
                    <div className="signup-glow signup-glow-two" />

                    <Link className="signup-brand" to="/" aria-label="Krikbuzz Live home">
                        <span className="signup-brand-icon"><Activity size={24} /></span>
                        <span>Krik<span>buzz</span></span>
                        <b>Live</b>
                    </Link>

                    <div className="signup-copy">
                        <div className="signup-live-status"><Radio size={13} /> JOIN THE COMMUNITY</div>
                        <h1>More than fans.<br />A <em>cricket family.</em></h1>
                        <p>Create your profile and stay closer to every match, prediction and moment.</p>
                    </div>

                    <div className="signup-community-card">
                        <div className="community-card-header">
                            <span><i /> 24,812 fans online</span>
                            <small>COMMUNITY</small>
                        </div>
                        <div className="community-members">
                            <div className="member-stack">
                                <span>AK</span><span>RM</span><span>VS</span><span>+2K</span>
                            </div>
                            <div>
                                <strong>Join the conversation</strong>
                                <small>Live chat · Match predictions · Leaderboards</small>
                            </div>
                        </div>
                    </div>

                    <div className="signup-stats">
                        <div><Users size={18} /><span><strong>24K+</strong><small>Active fans</small></span></div>
                        <div><Trophy size={18} /><span><strong>500+</strong><small>Live matches</small></span></div>
                    </div>
                </section>

                <main className="signup-panel">
                    <div className="signup-mobile-brand">
                        <span><Activity size={21} /></span>
                        <strong>Krik<span>buzz</span> <small>Live</small></strong>
                    </div>

                    <div className="signup-card">
                        <div className="signup-heading">
                            <span className="signup-heading-icon"><User size={19} /></span>
                            <div>
                                <p>CREATE ACCOUNT</p>
                                <h2>Join Krikbuzz</h2>
                            </div>
                        </div>
                        <p className="signup-subtitle">Set up your free fan profile in minutes.</p>

                        {error && <div className="signup-error" role="alert">{error}</div>}

                        <form onSubmit={handleSubmit}>
                            <div className="signup-input-group">
                                <label htmlFor="signup-name">Full name</label>
                                <div className="signup-input-wrap">
                                    <User size={18} />
                                    <input
                                        id="signup-name"
                                        type="text"
                                        name="fullName"
                                        placeholder="Enter your full name"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        autoComplete="name"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="signup-input-group">
                                <label htmlFor="signup-email">Email address</label>
                                <div className="signup-input-wrap">
                                    <Mail size={18} />
                                    <input
                                        id="signup-email"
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

                            <div className="signup-input-row">
                                <div className="signup-input-group">
                                    <label htmlFor="signup-password">Password</label>
                                    <div className="signup-input-wrap">
                                        <LockKeyhole size={18} />
                                        <input
                                            id="signup-password"
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            placeholder="Min. 8 characters"
                                            value={formData.password}
                                            onChange={handleChange}
                                            autoComplete="new-password"
                                            minLength={8}
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="signup-password-toggle"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                        >
                                            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                        </button>
                                    </div>
                                </div>

                                <div className="signup-input-group">
                                    <label htmlFor="signup-confirm">Confirm password</label>
                                    <div className="signup-input-wrap">
                                        <LockKeyhole size={18} />
                                        <input
                                            id="signup-confirm"
                                            type={showConfirm ? "text" : "password"}
                                            name="confirmPassword"
                                            placeholder="Repeat password"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            autoComplete="new-password"
                                            minLength={8}
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="signup-password-toggle"
                                            onClick={() => setShowConfirm(!showConfirm)}
                                            aria-label={showConfirm ? "Hide password" : "Show password"}
                                        >
                                            {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <label className="signup-terms">
                                <input
                                    type="checkbox"
                                    checked={acceptedTerms}
                                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                                />
                                <span>I agree to the <button type="button">Terms</button> and <button type="button">Privacy Policy</button>.</span>
                            </label>

                            <button type="submit" className="signup-button" disabled={loading}>
                                <span>{loading ? "Creating account..." : "Create account"}</span>
                                {!loading && <ArrowRight size={18} />}
                            </button>
                        </form>

                        <div className="signup-divider"><span>ALREADY A MEMBER?</span></div>

                        <Link to="/login" className="signup-login-button">Sign in to your account</Link>

                        <div className="signup-secure-note">
                            <ShieldCheck size={14} />
                            <span>Your account is protected and encrypted</span>
                        </div>
                    </div>

                    <p className="signup-copyright">© 2026 Krikbuzz Live. All rights reserved.</p>
                </main>
            </div>
        </div>
    );
};

export default Signup;
