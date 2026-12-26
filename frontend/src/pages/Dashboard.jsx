
import React, { useState } from "react";
import {
  Activity, Home, Radio, Trophy, MessageCircle,
  Bot, Settings, LogOut, Search, Bell, Menu,
  ChevronRight, CircleDot, Send, Zap, Target,
  TrendingUp, Users, Clock, Play
} from "lucide-react";

const matches = [
  {
    id: "demo",
    teamA: "IND",
    teamB: "AUS",
    teamAName: "India",
    teamBName: "Australia",
    scoreA: "145/3",
    scoreB: "Yet to bat",
    overs: "15.2",
    status: "LIVE",
    venue: "Wankhede Stadium, Mumbai",
    runRate: "9.45",
    target: "Australia need 146 to win"
  },
  {
    id: "demo2",
    teamA: "ENG",
    teamB: "PAK",
    teamAName: "England",
    teamBName: "Pakistan",
    scoreA: "178/5",
    scoreB: "165/7",
    overs: "19.2",
    status: "LIVE",
    venue: "Lord's, London",
    runRate: "8.56",
    target: "England won by 13 runs"
  }
];

const commentary = [
  { over: "15.2", runs: "4", text: "FOUR! Excellent cover drive. The ball races to the boundary.", type: "four" },
  { over: "15.1", runs: "1", text: "Good length delivery, pushed towards mid-off for a single.", type: "normal" },
  { over: "14.6", runs: "0", text: "Dot ball! The bowler keeps it tight.", type: "normal" },
  { over: "14.5", runs: "6", text: "SIX! Massive hit over deep mid-wicket!", type: "six" },
  { over: "14.4", runs: "1", text: "Quick single taken by the batter.", type: "normal" }
];

const leaderboard = [
  { name: "Rahul Sharma", points: 120, rank: 1 },
  { name: "Amit Kumar", points: 105, rank: 2 },
  { name: "Rohan Das", points: 90, rank: 3 },
  { name: "Priya Singh", points: 75, rank: 4 }
];

function Sidebar({ active, setActive, mobileOpen, setMobileOpen }) {
  const links = [
    { name: "Dashboard", icon: Home },
    { name: "Live Matches", icon: Radio },
    { name: "Leaderboard", icon: Trophy },
    { name: "Fan Chat", icon: MessageCircle },
    { name: "Ask Match AI", icon: Bot },
    { name: "Settings", icon: Settings }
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
        <div className="brand">
          <div className="brand-icon"><Activity size={25} /></div>
          <div>
            <h2>Krikbuzz<span>Live</span></h2>
            <small>CRICKET COMMUNITY</small>
          </div>
        </div>

        <div className="nav-label">MENU</div>

        <nav>
          {links.map((item) => (
            <button
              key={item.name}
              className={`nav-link ${active === item.name ? "active" : ""}`}
              onClick={() => {
                setActive(item.name);
                setMobileOpen(false);
              }}
            >
              <item.icon size={19} />
              <span>{item.name}</span>
              {item.name === "Live Matches" && (
                <span className="nav-count">2</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <Zap size={20} />
            <h4>Enjoy every moment!</h4>
            <p>Stay connected with live cricket action.</p>
          </div>

          <div className="profile">
            <div className="avatar">RS</div>
            <div className="profile-info">
              <strong>Rahul Sharma</strong>
              <small>Fan Account</small>
            </div>
            <LogOut size={17} />
          </div>
        </div>
      </aside>
    </>
  );
}

function Navbar({ setMobileOpen }) {
  return (
    <header className="navbar">
      <div className="nav-left">
        <button
          className="mobile-menu"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>
        <div>
          <h2>Cricket Dashboard</h2>
          <p>Welcome back! Catch every moment.</p>
        </div>
      </div>

      <div className="nav-actions">
        <button className="search-btn" aria-label="Search">
          <Search size={19} />
        </button>
        <button className="notification-btn" aria-label="Notifications">
          <Bell size={19} />
          <span />
        </button>
        <div className="nav-avatar">RS</div>
      </div>
    </header>
  );
}

function FeaturedMatch() {
  const match = matches[0];

  return (
    <section className="featured-match">
      <div className="featured-top">
        <div className="live-label">
          <span className="live-dot" /> LIVE MATCH
        </div>
        <span className="match-format">T20 INTERNATIONAL</span>
      </div>

      <div className="teams">
        <div className="team">
          <div className="team-flag">🇮🇳</div>
          <h3>{match.teamAName}</h3>
          <strong>{match.scoreA}</strong>
          <small>15.2 Overs</small>
        </div>

        <div className="vs">
          <span>VS</span>
          <small>2nd Innings</small>
        </div>

        <div className="team">
          <div className="team-flag">🇦🇺</div>
          <h3>{match.teamBName}</h3>
          <strong className="waiting-score">Yet to bat</strong>
          <small>0.0 Overs</small>
        </div>
      </div>

      <div className="match-result">
        <span>{match.target}</span>
        <span className="run-rate">CRR {match.runRate}</span>
      </div>

      <div className="match-footer">
        <span><Activity size={14} /> {match.venue}</span>
        <button onClick={() => document.getElementById("commentary")?.scrollIntoView({ behavior: "smooth" })}>
          Full Scorecard <ChevronRight size={15} />
        </button>
      </div>
    </section>
  );
}

function MatchCard({ match }) {
  return (
    <div className="match-card">
      <div className="card-match-top">
        <span>{match.teamA} vs {match.teamB}</span>
        <span className="small-live"><i /> {match.status}</span>
      </div>
      <div className="mini-team">
        <span>{match.teamA === "IND" ? "🇮🇳" : "🏴"} {match.teamAName}</span>
        <strong>{match.scoreA}</strong>
      </div>
      <div className="mini-team">
        <span>{match.teamB === "AUS" ? "🇦🇺" : "🇵🇰"} {match.teamBName}</span>
        <strong>{match.scoreB}</strong>
      </div>
      <div className="card-bottom">
        <span>{match.overs} Overs</span>
        <span>{match.venue}</span>
      </div>
    </div>
  );
}

function Commentary() {
  return (
    <section className="panel commentary-panel" id="commentary">
      <div className="panel-heading">
        <div>
          <h3>Live Commentary</h3>
          <p>Ball by ball updates</p>
        </div>
        <span className="live-pill"><i /> LIVE</span>
      </div>

      <div className="commentary-list">
        {commentary.map((ball, index) => (
          <div className="commentary-item" key={index}>
            <div className="ball-over">{ball.over}</div>
            <div className={`ball-runs ${ball.type}`}>{ball.runs}</div>
            <p>{ball.text}</p>
          </div>
        ))}
      </div>

      <button className="view-all">
        View all commentary <ChevronRight size={16} />
      </button>
    </section>
  );
}

function Prediction() {
  const [selected, setSelected] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const options = ["0-5", "6-10", "11+"];

  return (
    <section className="panel prediction-panel">
      <div className="panel-heading">
        <div>
          <h3>Over Prediction</h3>
          <p>Predict the next over runs</p>
        </div>
        <Target size={22} className="green-icon" />
      </div>

      <div className="prediction-info">
        <span>India vs Australia</span>
        <strong>Over 16</strong>
      </div>

      <div className="prediction-options">
        {options.map((option) => (
          <button
            key={option}
            disabled={submitted}
            className={selected === option ? "selected" : ""}
            onClick={() => setSelected(option)}
          >
            {option}
            <small>Runs</small>
          </button>
        ))}
      </div>

      <button
        className="submit-prediction"
        disabled={!selected || submitted}
        onClick={() => setSubmitted(true)}
      >
        {submitted ? "Prediction Submitted ✓" : "Submit Prediction"}
      </button>

      <p className="prediction-note">
        <Zap size={13} /> Correct prediction = 10 points
      </p>
    </section>
  );
}

function Leaderboard() {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>Top Predictors</h3>
          <p>Match leaderboard</p>
        </div>
        <Trophy className="gold-icon" size={22} />
      </div>

      <div className="leaderboard-list">
        {leaderboard.map((player) => (
          <div className="leaderboard-item" key={player.rank}>
            <span className={`rank rank-${player.rank}`}>
              {player.rank}
            </span>
            <div className="player-avatar">
              {player.name.charAt(0)}
            </div>
            <strong>{player.name}</strong>
            <span className="player-points">
              {player.points} pts
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function FanChat() {
  const [messages, setMessages] = useState([
    { name: "Amit", text: "What a fantastic shot! 🔥", time: "10:30" },
    { name: "Priya", text: "India is playing really well!", time: "10:31" },
    { name: "Rahul", text: "Need another big over!", time: "10:32" }
  ]);

  const [text, setText] = useState("");

  const sendMessage = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setMessages([
      ...messages,
      { name: "You", text: text.trim(), time: "Now" }
    ]);
    setText("");
  };

  return (
    <section className="panel chat-panel">
      <div className="panel-heading">
        <div>
          <h3>Fan Chat</h3>
          <p><span className="online-dot" /> Fans are discussing live</p>
        </div>
        <Users size={21} />
      </div>

      <div className="chat-messages" aria-live="polite">
        {messages.map((message, index) => (
          <div className="chat-message" key={index}>
            <div className="chat-avatar">{message.name.charAt(0)}</div>
            <div className="chat-content">
              <div>
                <strong>{message.name}</strong>
                <small>{message.time}</small>
              </div>
              <p>{message.text}</p>
            </div>
          </div>
        ))}
      </div>

      <form className="chat-form" onSubmit={sendMessage}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message..."
          aria-label="Chat message"
          maxLength={500}
        />
        <button type="submit" aria-label="Send message">
          <Send size={17} />
        </button>
      </form>
    </section>
  );
}

function AskMatch() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const ask = (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setAnswer(
      "This is a demo response. Connect the Ask Match API to get answers from live match data."
    );
    setQuestion("");
  };

  return (
    <section className="ai-panel">
      <div className="ai-title">
        <div className="ai-icon"><Bot size={23} /></div>
        <div>
          <h3>Ask the Match AI</h3>
          <p>Your intelligent cricket assistant</p>
        </div>
      </div>

      <p className="ai-description">
        Ask anything about the ongoing match and get instant answers.
      </p>

      <div className="suggested-questions">
        {["Who is the top scorer?", "Current run rate?"].map((q) => (
          <button key={q} onClick={() => setQuestion(q)}>{q}</button>
        ))}
      </div>

      {answer && <div className="ai-answer">{answer}</div>}

      <form className="ai-form" onSubmit={ask}>
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask your cricket question..."
          aria-label="Ask the match"
        />
        <button type="submit" aria-label="Ask question">
          <Send size={17} />
        </button>
      </form>
    </section>
  );
}

export default function Dashboard() {
  const [active, setActive] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      <Sidebar
        active={active}
        setActive={setActive}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="main-content">
        <Navbar setMobileOpen={setMobileOpen} />

        <div className="dashboard-content">
          <div className="welcome-row">
            <div>
              <h1>Match Center <span>🏏</span></h1>
              <p>Experience every ball, every run, every moment.</p>
            </div>
            <div className="date-label"><Clock size={15} /> Live Demo Match</div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon green-bg"><Radio /></div>
              <div><small>Live Matches</small><h2>02</h2></div>
              <span className="stat-trend">LIVE</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon blue-bg"><Users /></div>
              <div><small>Fans Online</small><h2>12.5K</h2></div>
              <span className="stat-trend">+12%</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon orange-bg"><Trophy /></div>
              <div><small>Your Points</small><h2>120</h2></div>
              <span className="stat-trend">+20</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon purple-bg"><Target /></div>
              <div><small>Predictions</small><h2>08</h2></div>
              <span className="stat-trend">Active</span>
            </div>
          </div>

          <div className="section-title">
            <div><h2>Featured Match</h2><p>Follow the action live</p></div>
            <span className="live-pill"><i /> LIVE NOW</span>
          </div>

          <FeaturedMatch />

          <div className="section-title matches-title">
            <div><h2>Other Live Matches</h2><p>Don't miss any action</p></div>
            <button>View all <ChevronRight size={15} /></button>
          </div>

          <div className="matches-grid">
            {matches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>

          <div className="main-grid">
            <div className="left-column">
              <Commentary />
              <FanChat />
            </div>
            <div className="right-column">
              <Prediction />
              <Leaderboard />
              <AskMatch />
            </div>
          </div>

          <footer className="dashboard-footer">
            <span>© 2026 Krikbuzz Live</span>
            <span>Made for Cricket Fans ❤️</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
