
import React, { useState } from "react";
import { FaTrophy, FaSearch, FaMedal } from "react-icons/fa";
import "./Leaderboard.css";

const players = [
  {
    id: 1,
    name: "Virat Kohli",
    team: "India",
    matches: 15,
    runs: 850,
    average: 70.83,
    strikeRate: 145.5,
  },
  {
    id: 2,
    name: "Rohit Sharma",
    team: "India",
    matches: 14,
    runs: 780,
    average: 60.0,
    strikeRate: 152.2,
  },
  {
    id: 3,
    name: "Babar Azam",
    team: "Pakistan",
    matches: 16,
    runs: 720,
    average: 55.38,
    strikeRate: 135.4,
  },
  {
    id: 4,
    name: "Jos Buttler",
    team: "England",
    matches: 13,
    runs: 650,
    average: 50.0,
    strikeRate: 148.2,
  },
  {
    id: 5,
    name: "David Warner",
    team: "Australia",
    matches: 12,
    runs: 590,
    average: 49.16,
    strikeRate: 140.8,
  },
];

const Leaderboard = () => {
  const [search, setSearch] = useState("");

  const filteredPlayers = players.filter((player) =>
    player.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="leaderboard-page">
      <div className="max-w-7xl">

        {/* Header */}
        <div className="leaderboard-header">
          <div className="trophy-icon">
            <FaTrophy />
          </div>

          <div>
            <h1>Leaderboard</h1>
            <p>Top performing cricket players</p>
          </div>
        </div>

        {/* Top Players */}
        <div className="top-players-grid">
          {players.slice(0, 3).map((player, index) => (
            <div
              key={player.id}
              className={`top-player-card ${
                index === 0 ? "first-place" : ""
              }`}
            >
              <div className="flex justify-between items-center">
                <FaMedal
                  className="rank-icon"
                  style={{
                    color:
                      index === 0
                        ? "#facc15"
                        : index === 1
                        ? "#cbd5e1"
                        : "#fb923c",
                  }}
                />

                <span className="rank-number">
                  Rank #{index + 1}
                </span>
              </div>

              <h2>{player.name}</h2>
              <p className="player-team">{player.team}</p>

              <p className="runs-label">Total Runs</p>
              <p className="runs-value">{player.runs}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="leaderboard-search">
          <FaSearch />

          <input
            type="text"
            placeholder="Search player..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Player Table */}
        <div className="leaderboard-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player</th>
                <th>Matches</th>
                <th>Runs</th>
                <th>Average</th>
                <th>Strike Rate</th>
              </tr>
            </thead>

            <tbody>
              {filteredPlayers.map((player) => (
                <tr key={player.id}>
                  <td className="rank-cell">
                    #{player.id}
                  </td>

                  <td>
                    <div className="player-name">
                      {player.name}
                    </div>
                    <div className="player-team-name">
                      {player.team}
                    </div>
                  </td>

                  <td>{player.matches}</td>

                  <td className="runs-cell">
                    {player.runs}
                  </td>

                  <td>{player.average}</td>

                  <td>{player.strikeRate}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredPlayers.length === 0 && (
            <div className="empty-state">
              No players found.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Leaderboard;
