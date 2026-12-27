
import React, { useState } from "react";
import { FaTrophy, FaSearch, FaMedal } from "react-icons/fa";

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
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8">

      {/* Header */}
      <div className="max-w-7xl mx-auto">

        <div className="flex items-center gap-3 mb-8">
          <div className="bg-yellow-500 p-3 rounded-xl">
            <FaTrophy className="text-2xl text-black" />
          </div>

          <div>
            <h1 className="text-3xl font-bold">Leaderboard</h1>
            <p className="text-gray-400">
              Top performing cricket players
            </p>
          </div>
        </div>

        {/* Top Players */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {players.slice(0, 3).map((player, index) => (
            <div
              key={player.id}
              className={`rounded-2xl p-6 border ${
                index === 0
                  ? "bg-yellow-500/10 border-yellow-500"
                  : "bg-slate-900 border-slate-700"
              }`}
            >
              <div className="flex justify-between items-center">
                <FaMedal
                  className={`text-3xl ${
                    index === 0
                      ? "text-yellow-400"
                      : index === 1
                      ? "text-gray-300"
                      : "text-orange-400"
                  }`}
                />

                <span className="text-sm text-gray-400">
                  Rank #{index + 1}
                </span>
              </div>

              <h2 className="text-xl font-bold mt-5">
                {player.name}
              </h2>

              <p className="text-gray-400">{player.team}</p>

              <div className="mt-5">
                <p className="text-gray-400 text-sm">Total Runs</p>
                <p className="text-3xl font-bold text-green-400">
                  {player.runs}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-6 max-w-md">
          <FaSearch className="absolute left-4 top-4 text-gray-400" />

          <input
            type="text"
            placeholder="Search player..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-green-500"
          />
        </div>

        {/* Player Table */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">
            <thead className="bg-slate-800 text-gray-400">
              <tr>
                <th className="p-4">Rank</th>
                <th className="p-4">Player</th>
                <th className="p-4">Matches</th>
                <th className="p-4">Runs</th>
                <th className="p-4">Average</th>
                <th className="p-4">Strike Rate</th>
              </tr>
            </thead>

            <tbody>
              {filteredPlayers.map((player) => (
                <tr
                  key={player.id}
                  className="border-t border-slate-800 hover:bg-slate-800/60 transition"
                >
                  <td className="p-4 font-bold">
                    #{player.id}
                  </td>

                  <td className="p-4">
                    <div className="font-semibold">{player.name}</div>
                    <div className="text-sm text-gray-400">
                      {player.team}
                    </div>
                  </td>

                  <td className="p-4">{player.matches}</td>

                  <td className="p-4 font-bold text-green-400">
                    {player.runs}
                  </td>

                  <td className="p-4">{player.average}</td>

                  <td className="p-4">{player.strikeRate}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredPlayers.length === 0 && (
            <p className="text-center text-gray-400 py-8">
              No players found.
            </p>
          )}
        </div>

      </div>
    </div>
  );
};

export default Leaderboard;
