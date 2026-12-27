
import React, { useState } from "react";
import {
  Search,
  Radio,
  Clock,
  MapPin,
  Trophy,
  Activity,
  RefreshCw,
  ChevronRight,
  Play,
  CalendarDays,
  Target,
  TrendingUp
} from "lucide-react";
import "./LiveMatches.css";

const matchesData = [
  {
    id: 1,
    status: "LIVE",
    format: "T20",
    tournament: "Premier Cricket League",
    team1: "India",
    team2: "Australia",
    short1: "IND",
    short2: "AUS",
    flag1: "🇮🇳",
    flag2: "🇦🇺",
    score1: "185/4",
    score2: "142/5",
    overs1: "20.0",
    overs2: "16.2",
    target: "Target 186",
    runRate: "8.69",
    requiredRate: "11.00",
    venue: "Eden Gardens, Kolkata",
    batting: "Australia",
    result: "Australia need 44 runs in 22 balls",
    featured: true
  },
  {
    id: 2,
    status: "LIVE",
    format: "ODI",
    tournament: "International Series",
    team1: "England",
    team2: "Pakistan",
    short1: "ENG",
    short2: "PAK",
    flag1: "🏴",
    flag2: "🇵🇰",
    score1: "245/6",
    score2: "0/0",
    overs1: "45.3",
    overs2: "0.0",
    target: "England batting",
    runRate: "5.38",
    requiredRate: "-",
    venue: "Lord's, London",
    batting: "England",
    result: "England batting first",
    featured: false
  },
  {
    id: 3,
    status: "UPCOMING",
    format: "T20",
    tournament: "T20 Championship",
    team1: "South Africa",
    team2: "New Zealand",
    short1: "SA",
    short2: "NZ",
    flag1: "🇿🇦",
    flag2: "🇳🇿",
    score1: "-",
    score2: "-",
    overs1: "-",
    overs2: "-",
    target: "Starts at 7:30 PM",
    runRate: "-",
    requiredRate: "-",
    venue: "Cape Town Stadium",
    batting: "-",
    result: "Match starts soon",
    featured: false
  },
  {
    id: 4,
    status: "COMPLETED",
    format: "T20",
    tournament: "Asia Cricket Cup",
    team1: "Bangladesh",
    team2: "Sri Lanka",
    short1: "BAN",
    short2: "SL",
    flag1: "🇧🇩",
    flag2: "🇱🇰",
    score1: "178/7",
    score2: "165/9",
    overs1: "20.0",
    overs2: "20.0",
    target: "Bangladesh won",
    runRate: "-",
    requiredRate: "-",
    venue: "Dhaka Stadium",
    batting: "-",
    result: "Bangladesh won by 13 runs",
    featured: false
  }
];

const LiveMatches = () => {
  const [matches] = useState(matchesData);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [activeFormat, setActiveFormat] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedMatch, setSelectedMatch] = useState(matchesData[0]);

  const filteredMatches = matches.filter((match) => {
    const statusMatch =
      activeFilter === "ALL" || match.status === activeFilter;

    const formatMatch =
      activeFormat === "ALL" || match.format === activeFormat;

    const searchMatch =
      `${match.team1} ${match.team2} ${match.tournament}`
        .toLowerCase()
        .includes(search.toLowerCase());

    return statusMatch && formatMatch && searchMatch;
  });

  const liveCount = matches.filter(
    (match) => match.status === "LIVE"
  ).length;

  return (
    <div className="live-page">

      {/* Header */}
      <div className="live-header">
        <div>
          <div className="live-breadcrumb">
            <span>Dashboard</span>
            <ChevronRight size={14} />
            <span>Live Matches</span>
          </div>

          <h1>Live Matches</h1>
          <p>Follow every moment of the cricket action.</p>
        </div>

        <div className="live-header-right">
          <div className="live-indicator">
            <span className="live-dot"></span>
            {liveCount} Matches Live
          </div>

          <button className="refresh-btn" onClick={() => window.location.reload()}>
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="live-stats-grid">
        <div className="live-stat-card">
          <div className="live-stat-icon red">
            <Radio size={22} />
          </div>
          <div>
            <span>Live Matches</span>
            <h2>{liveCount}</h2>
          </div>
        </div>

        <div className="live-stat-card">
          <div className="live-stat-icon blue">
            <CalendarDays size={22} />
          </div>
          <div>
            <span>Upcoming</span>
            <h2>{matches.filter(m => m.status === "UPCOMING").length}</h2>
          </div>
        </div>

        <div className="live-stat-card">
          <div className="live-stat-icon green">
            <Trophy size={22} />
          </div>
          <div>
            <span>Completed</span>
            <h2>{matches.filter(m => m.status === "COMPLETED").length}</h2>
          </div>
        </div>

        <div className="live-stat-card">
          <div className="live-stat-icon purple">
            <Activity size={22} />
          </div>
          <div>
            <span>Total Matches</span>
            <h2>{matches.length}</h2>
          </div>
        </div>
      </div>

      {/* Featured Match */}
      {selectedMatch && (
        <section className="featured-match">
          <div className="featured-top">
            <div className="featured-label">
              <span className="live-dot"></span>
              FEATURED MATCH
            </div>
            <span className="featured-format">{selectedMatch.format}</span>
          </div>

          <div className="featured-tournament">
            {selectedMatch.tournament}
          </div>

          <div className="featured-teams">
            <div className="featured-team">
              <span className="featured-flag">{selectedMatch.flag1}</span>
              <h2>{selectedMatch.team1}</h2>
              <div className="featured-score">{selectedMatch.score1}</div>
              <span className="featured-overs">
                Overs: {selectedMatch.overs1}
              </span>
            </div>

            <div className="featured-vs">
              <span>VS</span>
              <div className="vs-line"></div>
            </div>

            <div className="featured-team">
              <span className="featured-flag">{selectedMatch.flag2}</span>
              <h2>{selectedMatch.team2}</h2>
              <div className="featured-score">{selectedMatch.score2}</div>
              <span className="featured-overs">
                Overs: {selectedMatch.overs2}
              </span>
            </div>
          </div>

          <div className="featured-bottom">
            <div>
              <span className="featured-result">
                {selectedMatch.result}
              </span>
              <p>
                <MapPin size={14} />
                {selectedMatch.venue}
              </p>
            </div>

            <div className="featured-runrate">
              <div>
                <span>Run Rate</span>
                <strong>{selectedMatch.runRate}</strong>
              </div>
              <div>
                <span>Required Rate</span>
                <strong>{selectedMatch.requiredRate}</strong>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Search and Filters */}
      <div className="matches-toolbar">
        <div className="matches-title">
          <h2>All Matches</h2>
          <span>{filteredMatches.length} matches</span>
        </div>

        <div className="matches-controls">
          <div className="match-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search teams or tournament..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={activeFormat}
            onChange={(e) => setActiveFormat(e.target.value)}
          >
            <option value="ALL">All Formats</option>
            <option value="T20">T20</option>
            <option value="ODI">ODI</option>
            <option value="TEST">Test</option>
          </select>
        </div>
      </div>

      <div className="match-filter-tabs">
        {["ALL", "LIVE", "UPCOMING", "COMPLETED"].map((filter) => (
          <button
            key={filter}
            className={activeFilter === filter ? "active" : ""}
            onClick={() => setActiveFilter(filter)}
          >
            {filter === "ALL" ? "All Matches" : filter}
          </button>
        ))}
      </div>

      {/* Match Cards */}
      <div className="matches-list">
        {filteredMatches.map((match) => (
          <div className="match-card" key={match.id}>

            <div className="match-card-header">
              <div>
                <span className={`match-status ${match.status.toLowerCase()}`}>
                  {match.status === "LIVE" && <span className="live-dot"></span>}
                  {match.status}
                </span>
                <span className="match-format">{match.format}</span>
              </div>

              <span className="match-tournament">
                {match.tournament}
              </span>
            </div>

            <div className="match-card-teams">
              <div className="match-card-team">
                <span className="team-flag">{match.flag1}</span>
                <div>
                  <h3>{match.team1}</h3>
                  <span>{match.short1}</span>
                </div>
                <strong>{match.score1}</strong>
              </div>

              <div className="match-card-team">
                <span className="team-flag">{match.flag2}</span>
                <div>
                  <h3>{match.team2}</h3>
                  <span>{match.short2}</span>
                </div>
                <strong>{match.score2}</strong>
              </div>
            </div>

            <div className="match-card-footer">
              <div className="match-card-info">
                <span>
                  <MapPin size={13} />
                  {match.venue}
                </span>
                <p>{match.result}</p>
              </div>

              <button
                className="match-details-btn"
                onClick={() => setSelectedMatch(match)}
              >
                View Details
                <ChevronRight size={16} />
              </button>
            </div>

          </div>
        ))}

        {filteredMatches.length === 0 && (
          <div className="no-matches">
            <Search size={35} />
            <h3>No matches found</h3>
            <p>Try changing your search or filters.</p>
          </div>
        )}
      </div>

      {/* Bottom Information */}
      <div className="live-info-banner">
        <div className="live-info-icon">
          <TrendingUp size={25} />
        </div>
        <div>
          <h3>Stay updated with every ball</h3>
          <p>
            This page currently uses sample match data.
            Connect a cricket live-score API to display real-time scores.
          </p>
        </div>
      </div>

    </div>
  );
};

export default LiveMatches;
