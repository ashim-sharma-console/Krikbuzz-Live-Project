
import React, { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Trophy,
  Target,
  Activity,
  Users,
  Zap,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  Award,
  CircleDot,
  Shield,
  Timer
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";

import "./Statistics.css";

const performanceData = [
  { month: "Jan", runs: 420, wickets: 28 },
  { month: "Feb", runs: 510, wickets: 35 },
  { month: "Mar", runs: 390, wickets: 24 },
  { month: "Apr", runs: 620, wickets: 42 },
  { month: "May", runs: 550, wickets: 38 },
  { month: "Jun", runs: 710, wickets: 49 },
  { month: "Jul", runs: 650, wickets: 44 },
  { month: "Aug", runs: 780, wickets: 53 },
];

const winLossData = [
  { name: "Wins", value: 68, color: "#22c55e" },
  { name: "Losses", value: 22, color: "#ef4444" },
  { name: "Draws", value: 10, color: "#64748b" },
];

const teamData = [
  { name: "India", matches: 24, wins: 18, losses: 6, winRate: 75, color: "#3b82f6" },
  { name: "Australia", matches: 22, wins: 16, losses: 6, winRate: 73, color: "#eab308" },
  { name: "England", matches: 20, wins: 13, losses: 7, winRate: 65, color: "#ef4444" },
  { name: "Pakistan", matches: 19, wins: 11, losses: 8, winRate: 58, color: "#22c55e" },
  { name: "South Africa", matches: 18, wins: 10, losses: 8, winRate: 56, color: "#a855f7" },
];

const batsmen = [
  { name: "Virat Kohli", country: "India", matches: 18, runs: 986, average: 65.73, strikeRate: 142.5, color: "🇮🇳" },
  { name: "Babar Azam", country: "Pakistan", matches: 17, runs: 842, average: 60.14, strikeRate: 138.2, color: "🇵🇰" },
  { name: "Jos Buttler", country: "England", matches: 16, runs: 790, average: 52.66, strikeRate: 151.8, color: "🏴" },
  { name: "David Warner", country: "Australia", matches: 15, runs: 725, average: 48.33, strikeRate: 145.6, color: "🇦🇺" },
];

const bowlers = [
  { name: "Jasprit Bumrah", country: "India", wickets: 32, economy: 6.25, average: 18.4 },
  { name: "Shaheen Afridi", country: "Pakistan", wickets: 28, economy: 7.10, average: 21.3 },
  { name: "Pat Cummins", country: "Australia", wickets: 25, economy: 6.85, average: 23.2 },
  { name: "Rashid Khan", country: "Afghanistan", wickets: 24, economy: 6.40, average: 19.8 },
];

const Statistics = () => {
  const [format, setFormat] = useState("All Formats");
  const [period, setPeriod] = useState("Last 8 Months");

  return (
    <div className="stats-page">

      {/* Header */}
      <div className="stats-header">
        <div>
          <div className="stats-breadcrumb">
            <span>Dashboard</span>
            <span>/</span>
            <span>Statistics</span>
          </div>

          <h1>Cricket Statistics</h1>
          <p>Deep insights, performance analytics and match data.</p>
        </div>

        <div className="stats-header-controls">
          <select value={format} onChange={(e) => setFormat(e.target.value)}>
            <option>All Formats</option>
            <option>T20</option>
            <option>ODI</option>
            <option>Test</option>
          </select>

          <select value={period} onChange={(e) => setPeriod(e.target.value)}>
            <option>Last 8 Months</option>
            <option>Last 6 Months</option>
            <option>Last 30 Days</option>
            <option>This Year</option>
          </select>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="stats-overview-grid">

        <div className="stats-overview-card">
          <div className="stats-card-top">
            <div className="stats-icon blue"><Activity /></div>
            <span className="stats-trend positive">
              <ArrowUpRight size={15} /> 12.5%
            </span>
          </div>
          <span className="stats-card-label">Total Matches</span>
          <h2>248</h2>
          <p>Compared to previous period</p>
        </div>

        <div className="stats-overview-card">
          <div className="stats-card-top">
            <div className="stats-icon green"><Trophy /></div>
            <span className="stats-trend positive">
              <ArrowUpRight size={15} /> 8.2%
            </span>
          </div>
          <span className="stats-card-label">Total Wins</span>
          <h2>169</h2>
          <p>68.1% winning percentage</p>
        </div>

        <div className="stats-overview-card">
          <div className="stats-card-top">
            <div className="stats-icon purple"><Target /></div>
            <span className="stats-trend positive">
              <ArrowUpRight size={15} /> 15.3%
            </span>
          </div>
          <span className="stats-card-label">Total Runs</span>
          <h2>48,625</h2>
          <p>Across all formats</p>
        </div>

        <div className="stats-overview-card">
          <div className="stats-card-top">
            <div className="stats-icon orange"><Zap /></div>
            <span className="stats-trend negative">
              <ArrowDownRight size={15} /> 2.4%
            </span>
          </div>
          <span className="stats-card-label">Total Wickets</span>
          <h2>1,286</h2>
          <p>Across all matches</p>
        </div>

      </div>

      {/* Performance Chart */}
      <div className="stats-main-grid">

        <div className="stats-panel performance-panel">
          <div className="stats-panel-header">
            <div>
              <h2>Performance Overview</h2>
              <p>Monthly runs and wickets analysis</p>
            </div>

            <div className="chart-legend">
              <span><i className="legend-blue"></i> Runs</span>
              <span><i className="legend-green"></i> Wickets</span>
            </div>
          </div>

          <div className="performance-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="runsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="wicketsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="#29364a" strokeDasharray="4 4" vertical={false}/>
                <XAxis dataKey="month" stroke="#8492a6" tickLine={false}/>
                <YAxis stroke="#8492a6" tickLine={false}/>
                <Tooltip contentStyle={{
                  background: "#172235",
                  border: "1px solid #34445b",
                  borderRadius: "10px",
                  color: "#fff"
                }}/>

                <Area type="monotone" dataKey="runs" stroke="#3b82f6"
                  strokeWidth={3} fill="url(#runsGradient)"/>

                <Area type="monotone" dataKey="wickets" stroke="#22c55e"
                  strokeWidth={3} fill="url(#wicketsGradient)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Win Loss */}
        <div className="stats-panel winloss-panel">
          <div className="stats-panel-header">
            <div>
              <h2>Match Results</h2>
              <p>Win and loss distribution</p>
            </div>
          </div>

          <div className="winloss-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={winLossData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={5}
                >
                  {winLossData.map((entry, index) => (
                    <Cell key={index} fill={entry.color}/>
                  ))}
                </Pie>
                <Tooltip/>
              </PieChart>
            </ResponsiveContainer>

            <div className="winloss-center">
              <strong>68%</strong>
              <span>Win Rate</span>
            </div>
          </div>

          <div className="winloss-legend">
            {winLossData.map((item) => (
              <div key={item.name}>
                <span>
                  <i style={{ background: item.color }}></i>
                  {item.name}
                </span>
                <strong>{item.value}%</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Performance */}
      <div className="stats-panel team-performance-panel">
        <div className="stats-panel-header">
          <div>
            <h2>Team Performance</h2>
            <p>Top teams based on winning percentage</p>
          </div>
          <button className="stats-view-btn">View All</button>
        </div>

        <div className="team-table-wrapper">
          <table className="stats-table">
            <thead>
              <tr>
                <th>Team</th>
                <th>Matches</th>
                <th>Wins</th>
                <th>Losses</th>
                <th>Win Rate</th>
                <th>Performance</th>
              </tr>
            </thead>
            <tbody>
              {teamData.map((team) => (
                <tr key={team.name}>
                  <td className="stats-team-name">
                    <span className="team-color-dot" style={{background: team.color}}></span>
                    {team.name}
                  </td>
                  <td>{team.matches}</td>
                  <td className="green-text">{team.wins}</td>
                  <td className="red-text">{team.losses}</td>
                  <td><strong>{team.winRate}%</strong></td>
                  <td>
                    <div className="team-progress">
                      <div style={{
                        width: `${team.winRate}%`,
                        background: team.color
                      }}></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Batting and Bowling */}
      <div className="stats-player-grid">

        <div className="stats-panel player-panel">
          <div className="stats-panel-header">
            <div>
              <h2><Target size={18}/> Top Batters</h2>
              <p>Leading run scorers</p>
            </div>
            <Award className="panel-award"/>
          </div>

          <div className="player-list">
            {batsmen.map((player, index) => (
              <div className="player-row" key={player.name}>
                <span className="player-rank">{index + 1}</span>
                <span className="player-flag">{player.color}</span>
                <div className="player-details">
                  <h4>{player.name}</h4>
                  <span>{player.country} · {player.matches} Matches</span>
                </div>
                <div className="player-performance">
                  <strong>{player.runs}</strong>
                  <span>Runs</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="stats-panel player-panel">
          <div className="stats-panel-header">
            <div>
              <h2><Shield size={18}/> Top Bowlers</h2>
              <p>Leading wicket takers</p>
            </div>
            <Award className="panel-award"/>
          </div>

          <div className="player-list">
            {bowlers.map((player, index) => (
              <div className="player-row" key={player.name}>
                <span className="player-rank">{index + 1}</span>
                <span className="player-flag">🏏</span>
                <div className="player-details">
                  <h4>{player.name}</h4>
                  <span>{player.country} · Economy {player.economy}</span>
                </div>
                <div className="player-performance">
                  <strong>{player.wickets}</strong>
                  <span>Wickets</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Batting Analysis */}
      <div className="stats-panel batting-analysis">
        <div className="stats-panel-header">
          <div>
            <h2>Batting Analysis</h2>
            <p>Top players batting comparison</p>
          </div>
          <span className="analysis-tag">TOP 4 PLAYERS</span>
        </div>

        <div className="batting-table-wrapper">
          <table className="stats-table">
            <thead>
              <tr>
                <th>Player</th>
                <th>Matches</th>
                <th>Total Runs</th>
                <th>Average</th>
                <th>Strike Rate</th>
              </tr>
            </thead>
            <tbody>
              {batsmen.map((player) => (
                <tr key={player.name}>
                  <td className="stats-team-name">
                    <span>{player.color}</span>
                    {player.name}
                  </td>
                  <td>{player.matches}</td>
                  <td><strong>{player.runs}</strong></td>
                  <td>{player.average}</td>
                  <td className="blue-text">{player.strikeRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Cards */}
      <div className="stats-bottom-grid">

        <div className="stats-highlight-card">
          <div className="highlight-icon"><Trophy/></div>
          <div>
            <span>Highest Team Score</span>
            <h2>287/4</h2>
            <p>India vs Sri Lanka</p>
          </div>
        </div>

        <div className="stats-highlight-card">
          <div className="highlight-icon"><Zap/></div>
          <div>
            <span>Fastest Century</span>
            <h2>32 Balls</h2>
            <p>Power hitting performance</p>
          </div>
        </div>

        <div className="stats-highlight-card">
          <div className="highlight-icon"><CircleDot/></div>
          <div>
            <span>Best Bowling</span>
            <h2>6/12</h2>
            <p>Exceptional bowling figures</p>
          </div>
        </div>

      </div>

      <div className="stats-footer-note">
        <Timer size={16}/>
        Statistics are currently sample/demo data. Connect your cricket API
        and database to display actual match statistics.
      </div>

    </div>
  );
};

export default Statistics;
