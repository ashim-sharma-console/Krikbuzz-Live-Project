
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Home,
  Trophy,
  CalendarDays,
  BarChart3,
  MessageCircle,
  Settings,
  LogOut,
  Search,
  Bell,
  ChevronRight,
  Play,
  Clock,
  Users,
  TrendingUp,
  Send,
  CircleHelp,
  User,
  Zap,
  Target,
  Award,
} from "lucide-react";
import { useSelector } from "react-redux";


import "./Dashboard.css";

// Sidebar
const Sidebar = ({
  active,
  setActive,
  mobileOpen,
  setMobileOpen,
  user,
  handleLogout,
}) => {

  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", icon: Home, path: "/dashboard" },
    { name: "Live Matches", icon: Play, path: "/live-matches" },
    { name: "Schedule", icon: CalendarDays, path: "/schedule" },
    { name: "Leaderboard", icon: Trophy, path: "/leaderboard" },
    { name: "Statistics", icon: BarChart3, path: "/statistics" },
    { name: "Fan Chat", icon: MessageCircle, path: "/fan-chat" },
    { name: "Settings", icon: Settings, path: "/settings" },
  
  
  

  ];

  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">
            <Trophy size={25} />
          </div>
          <h2>Krikbuzz<span>Live</span></h2>

          <button
            className="close-sidebar"
            onClick={() => setMobileOpen(false)}
          >
            <X size={22} />
          </button>
        </div>

        <div className="sidebar-menu">
          <p className="menu-heading">MENU</p>

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`menu-item ${active === item.name ? "active" : ""
                  }`}
                onClick={() => {
                  setActive(item.name);
                  navigate(item.path);
                  setMobileOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">
              <User size={22} />
            </div>

            <div className="user-info">
              <h4>
                {user?.name ||
                  user?.fullName ||
                  user?.email ||
                  "User"}
              </h4>
              <p>Cricket Fan</p>
            </div>
          </div>

          <button className="sidebar-logout" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

// Navbar
const Navbar = ({ setMobileOpen, handleLogout, isLoggedIn }) => {
  const navigate = useNavigate();

  const { user } = useSelector(store => store.user)

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={23} />
        </button>

        <div>
          <h2>Dashboard</h2>
          <p>Welcome back, {user?.name || user?.fullName || "Cricket Fan"}!</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search matches..." />
        </div>

        <button className="notification-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        {isLoggedIn ? (
          <button className="nav-logout-btn" onClick={handleLogout}>
            <LogOut size={17} />
            Logout
          </button>
        ) : (
          <div className="auth-buttons">
            <button
              className="login-btn"
              onClick={() => navigate("/login")}
            >
              Login
            </button>

            <button
              className="signup-btn"
              onClick={() => navigate("/signup")}
            >
              Signup
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

// Stats Card
const StatsCard = ({ title, value, icon: Icon, change }) => {
  return (
    <div className="stats-card">
      <div className="stats-card-top">
        <div className="stats-icon">
          <Icon size={22} />
        </div>
        <span className="stats-change">{change}</span>
      </div>

      <h3>{value}</h3>
      <p>{title}</p>
    </div>
  );
};

// Featured Match
const FeaturedMatch = () => {
  return (
    <section className="featured-match">
      <div className="featured-top">
        <div>
          <span className="live-badge">
            <span></span> LIVE MATCH
          </span>
          <h2>India vs Australia</h2>
          <p>3rd ODI · International Cricket</p>
        </div>

        <span className="match-format">ODI</span>
      </div>

      <div className="featured-score">
        <div className="team-score">
          <div className="team-flag">🇮🇳</div>
          <h3>IND</h3>
          <h2>287/4</h2>
          <p>42.3 Overs</p>
        </div>

        <div className="score-vs">
          <span>VS</span>
          <p>India batting</p>
        </div>

        <div className="team-score">
          <div className="team-flag">🇦🇺</div>
          <h3>AUS</h3>
          <h2>Yet to bat</h2>
          <p>Target pending</p>
        </div>
      </div>

      <div className="match-progress">
        <div className="progress-info">
          <span>Match Progress</span>
          <span>42.3 / 50 Overs</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: "85%" }}></div>
        </div>
      </div>

      <div className="featured-footer">
        <span>
          <Clock size={16} /> Live score updates
        </span>
        <button>
          Match Details <ChevronRight size={17} />
        </button>
      </div>
    </section>
  );
};

// Match Card
const MatchCard = ({ team1, team2, score1, score2, status, time }) => {
  return (
    <div className="match-card">
      <div className="match-card-header">
        <span>{status}</span>
        <span>{time}</span>
      </div>

      <div className="match-team">
        <div className="team-name">
          <span>{team1.flag}</span>
          <h4>{team1.name}</h4>
        </div>
        <strong>{score1}</strong>
      </div>

      <div className="match-team">
        <div className="team-name">
          <span>{team2.flag}</span>
          <h4>{team2.name}</h4>
        </div>
        <strong>{score2}</strong>
      </div>

      <div className="match-card-footer">
        <span>International Cricket</span>
        <ChevronRight size={18} />
      </div>
    </div>
  );
};

// Commentary
const Commentary = () => {
  const comments = [
    {
      over: "42.3",
      title: "FOUR!",
      description: "Beautiful cover drive. The ball races to the boundary.",
      type: "four",
    },
    {
      over: "42.2",
      title: "1 Run",
      description: "Quick single taken by the batsman.",
      type: "normal",
    },
    {
      over: "42.1",
      title: "DOT BALL",
      description: "Good length delivery. No run scored.",
      type: "normal",
    },
  ];

  return (
    <div className="content-card">
      <div className="section-header">
        <h3>Live Commentary</h3>
        <span className="live-text">LIVE</span>
      </div>

      <div className="commentary-list">
        {comments.map((item, index) => (
          <div className="commentary-item" key={index}>
            <div className="commentary-over">{item.over}</div>

            <div className="commentary-details">
              <h4 className={item.type === "four" ? "highlight-text" : ""}>
                {item.title}
              </h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Prediction
const Prediction = () => {
  const [selected, setSelected] = useState("");

  return (
    <div className="content-card prediction-card">
      <div className="section-header">
        <h3>Match Prediction</h3>
        <Target size={20} />
      </div>

      <p className="prediction-question">
        Who will win today's match?
      </p>

      <div className="prediction-options">
        <button
          className={selected === "India" ? "selected" : ""}
          onClick={() => setSelected("India")}
        >
          🇮🇳 India
        </button>

        <button
          className={selected === "Australia" ? "selected" : ""}
          onClick={() => setSelected("Australia")}
        >
          🇦🇺 Australia
        </button>
      </div>

      {selected && (
        <p className="prediction-success">
          Your selection: {selected}
        </p>
      )}

      <p className="prediction-note">
        Demo prediction only. No prizes or betting.
      </p>
    </div>
  );
};

// Leaderboard
const Leaderboard = () => {
  const players = [
    { name: "Virat Kohli", team: "India", points: 950, rank: 1 },
    { name: "Rohit Sharma", team: "India", points: 890, rank: 2 },
    { name: "Steve Smith", team: "Australia", points: 850, rank: 3 },
    { name: "Babar Azam", team: "Pakistan", points: 820, rank: 4 },
  ];

  return (
    <div className="content-card">
      <div className="section-header">
        <h3>Top Players</h3>
        <Award size={20} />
      </div>

      <div className="leaderboard-list">
        {players.map((player) => (
          <div className="leaderboard-item" key={player.rank}>
            <span className="player-rank">{player.rank}</span>

            <div className="player-avatar">
              {player.name.charAt(0)}
            </div>

            <div className="player-details">
              <h4>{player.name}</h4>
              <p>{player.team}</p>
            </div>

            <strong>{player.points}</strong>
          </div>
        ))}
      </div>
    </div>
  );
};

// Fan Chat
const FanChat = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      name: "Rahul",
      text: "What a great innings!",
    },
    {
      id: 2,
      name: "Amit",
      text: "India is playing really well.",
    },
  ]);

  const handleSend = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: "You",
        text: message.trim(),
      },
    ]);

    setMessage("");
  };

  return (
    <div className="content-card fan-chat">
      <div className="section-header">
        <h3>Fan Community</h3>
        <Users size={20} />
      </div>

      <div className="chat-messages">
        {messages.map((item) => (
          <div className="chat-message" key={item.id}>
            <div className="chat-avatar">
              {item.name.charAt(0)}
            </div>

            <div>
              <h4>{item.name}</h4>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      <form className="chat-input" onSubmit={handleSend}>
        <input
          type="text"
          placeholder="Write a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button type="submit">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

// Ask Match
const AskMatch = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleAsk = (e) => {
    e.preventDefault();

    if (!question.trim()) return;

    setAnswer(
      "This demo assistant is ready for integration with your cricket data API."
    );

    setQuestion("");
  };

  return (
    <div className="content-card ask-match">
      <div className="section-header">
        <h3>Ask Match Assistant</h3>
        <CircleHelp size={20} />
      </div>

      <p>Ask a question about the current match.</p>

      <form onSubmit={handleAsk} className="ask-form">
        <input
          type="text"
          placeholder="e.g. Who is batting now?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button type="submit">Ask</button>
      </form>

      {answer && <div className="assistant-answer">{answer}</div>}
    </div>
  );
};

// Main Dashboard
const Dashboard = () => {
  const navigate = useNavigate();

  const [active, setActive] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  };

  const [user] = useState(getUser);

  const token =
    localStorage.getItem("accessToken") ||
    localStorage.getItem("token");

  const isLoggedIn = Boolean(token);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="dashboard-layout">
      <Sidebar
        active={active}
        setActive={setActive}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        user={user}
        handleLogout={handleLogout}
      />

      <main className="dashboard-main">
        <Navbar
          setMobileOpen={setMobileOpen}
          user={user}
          handleLogout={handleLogout}
          isLoggedIn={isLoggedIn}
        />

        <div className="dashboard-content">
          <div className="page-heading">
            <div>
              <h1>Cricket Dashboard</h1>
              <p>Track live matches, scores and cricket updates.</p>
            </div>

            <div className="heading-date">
              <CalendarDays size={17} />
              <span>{new Date().toLocaleDateString("en-IN")}</span>
            </div>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            <StatsCard
              title="Live Matches"
              value="12"
              icon={Play}
              change="+2 Today"
            />

            <StatsCard
              title="Total Teams"
              value="24"
              icon={Users}
              change="Active"
            />

            <StatsCard
              title="Total Players"
              value="240"
              icon={Trophy}
              change="+12 New"
            />

            <StatsCard
              title="Match Updates"
              value="85"
              icon={TrendingUp}
              change="Live"
            />
          </div>

          {/* Featured Match */}
          <div className="dashboard-section">
            <FeaturedMatch />
          </div>

          {/* Matches */}
          <div className="section-title">
            <div>
              <h2>Recent Matches</h2>
              <p>Latest cricket match updates</p>
            </div>

            <button className="view-all-btn">
              View All <ChevronRight size={17} />
            </button>
          </div>

          <div className="matches-grid">
            <MatchCard
              team1={{ name: "England", flag: "🏴" }}
              team2={{ name: "Pakistan", flag: "🇵🇰" }}
              score1="245/6"
              score2="180/4"
              status="LIVE"
              time="32.4 Overs"
            />

            <MatchCard
              team1={{ name: "South Africa", flag: "🇿🇦" }}
              team2={{ name: "New Zealand", flag: "🇳🇿" }}
              score1="Yet to bat"
              score2="Yet to bat"
              status="UPCOMING"
              time="Tomorrow"
            />

            <MatchCard
              team1={{ name: "Sri Lanka", flag: "🇱🇰" }}
              team2={{ name: "Bangladesh", flag: "🇧🇩" }}
              score1="210/8"
              score2="211/5"
              status="COMPLETED"
              time="Match Finished"
            />
          </div>

          {/* Lower Sections */}
          <div className="dashboard-columns">
            <div className="dashboard-column">
              <Commentary />
              <FanChat />
              <AskMatch />
            </div>

            <div className="dashboard-column">
              <Prediction />
              <Leaderboard />
            </div>
          </div>

          <footer className="dashboard-footer">
            <p>
              © {new Date().getFullYear()} Krikbuzz Live. All rights reserved.
            </p>
            <span>
              <Zap size={15} /> Cricket updates made simple
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
