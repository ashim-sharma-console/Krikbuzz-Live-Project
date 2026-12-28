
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
  ArrowUpRight,
  Radio,
} from "lucide-react";
import { useSelector } from "react-redux";
import useLiveMatch from "../hooks/useLiveMatch";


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
const FeaturedMatch = ({ liveMatch, overs, runRate, loading, error, onViewMatch }) => {
  const innings = liveMatch?.innings || 1;
  const legalBalls = liveMatch?.legalBalls || 0;
  const teamA = liveMatch?.teamA || "India";
  const teamB = liveMatch?.teamB || "Australia";
  const scoreA = !liveMatch
    ? loading ? "Connecting..." : "--"
    : innings === 1
      ? `${liveMatch.runs}/${liveMatch.wickets}`
      : liveMatch.firstInningsRuns == null
        ? "Innings 1"
        : `${liveMatch.firstInningsRuns}/${liveMatch.firstInningsWickets ?? 0}`;
  const scoreB = !liveMatch
    ? loading ? "Waiting..." : "--"
    : innings === 1
      ? "Yet to bat"
      : `${liveMatch.runs}/${liveMatch.wickets}`;
  const progress = Math.min(100, (legalBalls / 120) * 100);

  return (
    <section className="featured-match">
      <div className="featured-top">
        <div>
          <span className="live-badge">
            <span></span> {error ? "FEED OFFLINE" : loading ? "CONNECTING" : "LIVE MATCH"}
          </span>
          <h2>{teamA} vs {teamB}</h2>
          <p>{liveMatch?.format || "T20"} · {liveMatch?.tournament || "Live match feed"}</p>
        </div>

        <span className="match-format">{liveMatch?.format || "T20"}</span>
      </div>

      <div className="featured-score">
        <div className="team-score">
          <div className="team-flag">🇮🇳</div>
          <h3>{teamA}</h3>
          <h2>{scoreA}</h2>
          <p>{innings === 1 ? `${overs} Overs` : "First innings"}</p>
        </div>

        <div className="score-vs">
          <span>VS</span>
          <p>{liveMatch ? `${innings === 1 ? teamA : teamB} batting` : error || "Waiting for backend"}</p>
        </div>

        <div className="team-score">
          <div className="team-flag">🇦🇺</div>
          <h3>{teamB}</h3>
          <h2>{scoreB}</h2>
          <p>{innings === 2 ? `${overs} Overs` : "Current innings"}</p>
        </div>
      </div>

      <div className="match-progress">
        <div className="progress-info">
          <span>Live score · Run rate {runRate}</span>
          <span>{overs} / 20 Overs</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="featured-footer">
        <span>
          <Clock size={16} /> {liveMatch ? `Ball #${liveMatch.lastSeq || 0} · Auto-updating` : "Live score updates"}
        </span>
        <button onClick={onViewMatch}>
          Match Details <ArrowUpRight size={16} />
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
const Commentary = ({ balls, loading, error, isLive, connectionStatus }) => {
  const comments = [...balls].slice(-5).reverse();
  const statusLabel = loading
    ? "SYNCING"
    : error
      ? "OFFLINE"
      : !isLive
        ? "WAITING"
        : connectionStatus === "connected"
          ? "LIVE"
          : connectionStatus === "polling"
            ? "POLLING"
            : "RECONNECTING";

  return (
    <div className="content-card">
      <div className="section-header">
        <h3>Live Commentary</h3>
        <span className="live-text">{statusLabel}</span>
      </div>

      <div className="commentary-list">
        {loading ? (
          <p>Connecting to live commentary...</p>
        ) : error ? (
          <p>Commentary is unavailable: {error}</p>
        ) : comments.length === 0 ? (
          <p>Waiting for the first delivery...</p>
        ) : (
          comments.map((ball) => {
            let title = `${ball.runs} RUN${ball.runs === 1 ? "" : "S"}`;
            if (ball.wicket) title = "WICKET!";
            else if (ball.runs === 6) title = "SIX!";
            else if (ball.runs === 4) title = "FOUR!";
            else if (!ball.legal) title = (ball.extraType || "EXTRA").toUpperCase();
            else if (ball.runs === 0) title = "DOT BALL";

            const description = ball.commentary?.trim() ||
              `${ball.runs} run${ball.runs === 1 ? "" : "s"} recorded on this delivery.`;
            const highlighted = ball.wicket || ball.runs === 4 || ball.runs === 6;

            return (
              <div className="commentary-item" key={`${ball.matchId}-${ball.seq}`}>
                <div className="commentary-over">
                  {ball.over}.{ball.ball}
                </div>

                <div className="commentary-details">
                  <h4 className={highlighted ? "highlight-text" : ""}>{title}</h4>
                  <p>{description}</p>
                </div>
              </div>
            );
          })
        )}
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
  const {
    match: liveMatch,
    balls,
    overs,
    runRate,
    loading,
    error,
    connectionStatus
  } = useLiveMatch("demo");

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
              <span className="heading-eyebrow"><Radio size={13} /> KRIKBUZZ MATCH CENTER</span>
              <h1>Cricket Dashboard</h1>
              <p>Track live matches, scores and cricket updates.</p>
            </div>

            <div className="dashboard-hero-actions">
              <div className="heading-date">
                <CalendarDays size={17} />
                <span>{new Date().toLocaleDateString("en-IN")}</span>
              </div>
              <button className="hero-live-link" onClick={() => navigate("/live-matches")}>
                <Play size={15} fill="currentColor" />
                Watch live
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            <StatsCard
              title="Live Matches"
              value={liveMatch?.status === "live" ? "1" : liveMatch ? "0" : "--"}
              icon={Play}
              change={liveMatch?.status === "live" ? "LIVE" : loading ? "Syncing" : "Offline"}
            />

            <StatsCard
              title="Teams Playing"
              value={liveMatch ? "2" : "--"}
              icon={Users}
              change={liveMatch ? "Demo match" : "Waiting"}
            />

            <StatsCard
              title="Legal Deliveries"
              value={liveMatch?.legalBalls ?? "--"}
              icon={Trophy}
              change={liveMatch ? `${overs} overs` : "Waiting"}
            />

            <StatsCard
              title="Ball Updates"
              value={liveMatch?.lastSeq ?? "--"}
              icon={TrendingUp}
              change={liveMatch ? "WebSocket" : "Connecting"}
            />
          </div>

          {/* Featured Match */}
          <div className="dashboard-section">
            <FeaturedMatch
              liveMatch={liveMatch}
              overs={overs}
              runRate={runRate}
              loading={loading}
              error={error}
              onViewMatch={() => navigate("/live-matches")}
            />
          </div>

          {/* Matches */}
          <div className="section-title">
            <div>
              <h2>Live Match Center</h2>
              <p>Live scoreboard from the backend feed</p>
            </div>

            <button className="view-all-btn" onClick={() => navigate("/live-matches")}>
              View All <ChevronRight size={17} />
            </button>
          </div>

          <div className="matches-grid">
            <MatchCard
              team1={{ name: liveMatch?.teamA || "India", flag: "🇮🇳" }}
              team2={{ name: liveMatch?.teamB || "Australia", flag: "🇦🇺" }}
              score1={liveMatch
                ? liveMatch.innings === 1
                  ? `${liveMatch.runs}/${liveMatch.wickets}`
                  : liveMatch.firstInningsRuns == null
                    ? "Innings 1"
                    : `${liveMatch.firstInningsRuns}/${liveMatch.firstInningsWickets ?? 0}`
                : loading ? "Connecting..." : "Unavailable"}
              score2={liveMatch
                ? liveMatch.innings === 1
                  ? "Yet to bat"
                  : `${liveMatch.runs}/${liveMatch.wickets}`
                : loading ? "Waiting..." : "Unavailable"}
              status={liveMatch?.status?.toUpperCase() || (loading ? "CONNECTING" : "OFFLINE")}
              time={liveMatch ? `${overs} Overs · RR ${runRate}` : "Waiting for backend"}
            />
          </div>

          {/* Lower Sections */}
          <div className="dashboard-columns">
            <div className="dashboard-column">
              <Commentary
                balls={balls}
                loading={loading}
                error={error}
                isLive={liveMatch?.status === "live"}
                connectionStatus={connectionStatus}
              />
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
