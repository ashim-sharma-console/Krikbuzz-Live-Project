
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import useLiveMatch from "../hooks/useLiveMatch";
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

const API = (import.meta.env.VITE_API_URL || "http://localhost:8000")
  .replace(/\/+$/, "");

const TEAM_DETAILS = {
  India: { short: "IND", flag: "🇮🇳" },
  Australia: { short: "AUS", flag: "🇦🇺" },
  England: { short: "ENG", flag: "🏴" },
  Pakistan: { short: "PAK", flag: "🇵🇰" },
  Bangladesh: { short: "BAN", flag: "🇧🇩" },
  "Sri Lanka": { short: "SL", flag: "🇱🇰" },
  "South Africa": { short: "SA", flag: "🇿🇦" },
  "New Zealand": { short: "NZ", flag: "🇳🇿" },
};

const oversFromBalls = (legalBalls = 0) =>
  `${Math.floor(legalBalls / 6)}.${legalBalls % 6}`;

const toMatchView = (match) => {
  const battingFirst = match.innings === 1;
  const runs = Number(match.runs) || 0;
  const wickets = Number(match.wickets) || 0;
  const legalBalls = Number(match.legalBalls) || 0;
  const team1 = match.teamA || "Team A";
  const team2 = match.teamB || "Team B";
  const team1Details = TEAM_DETAILS[team1] || { short: team1.slice(0, 3).toUpperCase(), flag: "🏏" };
  const team2Details = TEAM_DETAILS[team2] || { short: team2.slice(0, 3).toUpperCase(), flag: "🏏" };
  const status = (match.status || "upcoming").toUpperCase();

  return {
    id: match.matchId,
    matchId: match.matchId,
    status,
    format: match.format || "T20",
    tournament: match.tournament || "Krikbuzz Live",
    team1,
    team2,
    short1: team1Details.short,
    short2: team2Details.short,
    flag1: team1Details.flag,
    flag2: team2Details.flag,
    score1: status === "UPCOMING"
      ? "-"
      : battingFirst
        ? `${runs}/${wickets}`
        : match.firstInningsRuns == null
          ? "Innings 1"
          : `${match.firstInningsRuns}/${match.firstInningsWickets ?? 0}`,
    score2: status === "UPCOMING" ? "-" : battingFirst ? "Yet to bat" : `${runs}/${wickets}`,
    overs1: status === "UPCOMING" ? "-" : battingFirst ? oversFromBalls(legalBalls) : "Completed",
    overs2: status === "UPCOMING" ? "-" : battingFirst ? "-" : oversFromBalls(legalBalls),
    target: battingFirst ? "First innings" : `Target ${runs + 1}`,
    runRate: legalBalls ? (runs / (legalBalls / 6)).toFixed(2) : "0.00",
    requiredRate: "-",
    venue: match.venue || "Venue to be announced",
    batting: status === "LIVE" ? (battingFirst ? team1 : team2) : "-",
    result: status === "LIVE"
      ? `${battingFirst ? team1 : team2} batting · ${oversFromBalls(legalBalls)} overs`
      : status === "COMPLETED" ? "Match completed" : "Match starts soon",
  };
};

const LiveMatches = () => {
  const [backendMatches, setBackendMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [activeFormat, setActiveFormat] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedMatchId, setSelectedMatchId] = useState("demo");
  const { match: liveDemo } = useLiveMatch("demo");

  useEffect(() => {
    let active = true;

    const loadMatches = async () => {
      try {
        const { data } = await axios.get(`${API}/api/matches`, { timeout: 10000 });
        if (!data.success || !Array.isArray(data.matches)) {
          throw new Error(data.message || "Invalid matches response");
        }
        if (active) {
          setBackendMatches(data.matches);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.response?.data?.message || err.message || "Unable to load matches");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadMatches();
    const timer = window.setInterval(loadMatches, 5000);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [refreshKey]);

  const matches = useMemo(() => backendMatches.map((match) => {
    const current = match.matchId === "demo" && liveDemo
      ? { ...match, ...liveDemo }
      : match;
    return toMatchView(current);
  }), [backendMatches, liveDemo]);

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
  const selectedMatch =
    matches.find((match) => match.id === selectedMatchId) || filteredMatches[0] || matches[0];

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

          <button className="refresh-btn" onClick={() => {
            setLoading(true);
            setRefreshKey((current) => current + 1);
          }}>
            <RefreshCw size={17} />
            {loading ? "Updating..." : "Refresh"}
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
                onClick={() => setSelectedMatchId(match.id)}
              >
                View Details
                <ChevronRight size={16} />
              </button>
            </div>

          </div>
        ))}

        {filteredMatches.length === 0 && (
          <div className="no-matches">
            {loading ? <RefreshCw size={35} /> : <Search size={35} />}
            <h3>{loading ? "Connecting to live match feed..." : error ? "Backend connection failed" : "No matches found"}</h3>
            <p>{error || (loading ? "Loading match data from the server." : "Try changing your search or filters.")}</p>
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
            {error
              ? `Live feed unavailable: ${error}`
              : "Scores refresh from your backend and live ball updates stream over WebSocket."}
          </p>
        </div>
      </div>

    </div>
  );
};

export default LiveMatches;
