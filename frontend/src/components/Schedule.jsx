
import React, { useState } from "react";
import {
    CalendarDays,
    Clock,
    MapPin,
    Trophy,
    Search,
    Filter,
    Bell,
    Radio,
    CalendarCheck,
    ChevronRight
} from "lucide-react";

import "./Schedule.css";

const matches = [
    {
        id: 1,
        team1: "India",
        team2: "Australia",
        flag1: "🇮🇳",
        flag2: "🇦🇺",
        date: "2026-12-28",
        time: "7:00 PM",
        venue: "Wankhede Stadium, Mumbai",
        format: "T20",
        tournament: "International Series",
        status: "Upcoming"
    },
    {
        id: 2,
        team1: "England",
        team2: "Pakistan",
        flag1: "🏴",
        flag2: "🇵🇰",
        date: "2026-12-29",
        time: "6:30 PM",
        venue: "Lord's Cricket Ground",
        format: "ODI",
        tournament: "International Series",
        status: "Upcoming"
    },
    {
        id: 3,
        team1: "South Africa",
        team2: "New Zealand",
        flag1: "🇿🇦",
        flag2: "🇳🇿",
        date: "2026-12-30",
        time: "2:00 PM",
        venue: "Newlands, Cape Town",
        format: "Test",
        tournament: "Test Championship",
        status: "Upcoming"
    },
    {
        id: 4,
        team1: "Bangladesh",
        team2: "Sri Lanka",
        flag1: "🇧🇩",
        flag2: "🇱🇰",
        date: "2026-12-31",
        time: "3:30 PM",
        venue: "Mirpur Stadium, Dhaka",
        format: "T20",
        tournament: "Asia Cricket Series",
        status: "Upcoming"
    },
    {
        id: 5,
        team1: "India",
        team2: "England",
        flag1: "🇮🇳",
        flag2: "🏴",
        date: "2026-12-25",
        time: "7:00 PM",
        venue: "Eden Gardens, Kolkata",
        format: "T20",
        tournament: "International Series",
        status: "Completed"
    },
    {
        id: 6,
        team1: "Australia",
        team2: "Pakistan",
        flag1: "🇦🇺",
        flag2: "🇵🇰",
        date: "2026-12-24",
        time: "2:00 PM",
        venue: "Melbourne Cricket Ground",
        format: "ODI",
        tournament: "International Series",
        status: "Completed"
    }
];

const Schedule = () => {

    const [filter, setFilter] = useState("All");
    const [format, setFormat] = useState("All");
    const [search, setSearch] = useState("");
    const [reminders, setReminders] = useState([]);

    const filteredMatches = matches.filter((match) => {

        const statusMatch =
            filter === "All" || match.status === filter;

        const formatMatch =
            format === "All" || match.format === format;

        const searchMatch =
            `${match.team1} ${match.team2} ${match.venue}`
                .toLowerCase()
                .includes(search.toLowerCase());

        return statusMatch && formatMatch && searchMatch;
    });

    const upcoming = matches.filter(
        item => item.status === "Upcoming"
    ).length;

    const completed = matches.filter(
        item => item.status === "Completed"
    ).length;

    const formatDate = (date) => {
        return new Date(date + "T00:00:00").toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );
    };

    const toggleReminder = (id) => {
        setReminders(prev =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );
    };

    return (
        <div className="schedule-page">

            {/* Header */}
            <div className="schedule-header">
                <div>
                    <span className="schedule-label">
                        <CalendarDays size={16} />
                        MATCH CENTER
                    </span>

                    <h1>Match Schedule</h1>

                    <p>
                        Never miss your favourite cricket matches.
                    </p>
                </div>

                <div className="schedule-header-icon">
                    <CalendarCheck size={38} />
                </div>
            </div>

            {/* Statistics */}
            <div className="schedule-stats">

                <div className="schedule-stat-card">
                    <div className="schedule-stat-icon green">
                        <Trophy size={23} />
                    </div>
                    <div>
                        <p>Total Matches</p>
                        <h2>{matches.length}</h2>
                    </div>
                </div>

                <div className="schedule-stat-card">
                    <div className="schedule-stat-icon blue">
                        <Clock size={23} />
                    </div>
                    <div>
                        <p>Upcoming</p>
                        <h2>{upcoming}</h2>
                    </div>
                </div>

                <div className="schedule-stat-card">
                    <div className="schedule-stat-icon orange">
                        <Radio size={23} />
                    </div>
                    <div>
                        <p>Completed</p>
                        <h2>{completed}</h2>
                    </div>
                </div>

            </div>

            {/* Search and Filters */}
            <div className="schedule-filter-panel">

                <div className="schedule-search">
                    <Search size={19} />
                    <input
                        type="text"
                        placeholder="Search team or venue..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                <div className="schedule-tabs">
                    {["All", "Upcoming", "Completed"].map(item => (
                        <button
                            key={item}
                            className={filter === item ? "active" : ""}
                            onClick={() => setFilter(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <div className="schedule-format">
                    <Filter size={17} />
                    <select
                        value={format}
                        onChange={e => setFormat(e.target.value)}
                    >
                        <option value="All">All Formats</option>
                        <option value="T20">T20</option>
                        <option value="ODI">ODI</option>
                        <option value="Test">Test</option>
                    </select>
                </div>

            </div>

            {/* Match Heading */}
            <div className="schedule-section-heading">
                <div>
                    <h2>Cricket Fixtures</h2>
                    <p>Explore all cricket matches</p>
                </div>

                <span>{filteredMatches.length} Matches</span>
            </div>

            {/* Match Cards */}
            <div className="schedule-grid">

                {filteredMatches.length > 0 ? (
                    filteredMatches.map(match => (

                        <div className="schedule-card" key={match.id}>

                            <div className="schedule-card-top">
                                <span className="schedule-tournament">
                                    <Trophy size={14} />
                                    {match.tournament}
                                </span>

                                <span className={`schedule-status ${
                                    match.status === "Upcoming"
                                        ? "upcoming"
                                        : "completed"
                                }`}>
                                    {match.status}
                                </span>
                            </div>

                            <div className="schedule-teams">

                                <div className="schedule-team">
                                    <span>{match.flag1}</span>
                                    <h3>{match.team1}</h3>
                                </div>

                                <div className="schedule-vs">
                                    VS
                                    <small>{match.format}</small>
                                </div>

                                <div className="schedule-team">
                                    <span>{match.flag2}</span>
                                    <h3>{match.team2}</h3>
                                </div>

                            </div>

                            <div className="schedule-details">

                                <p>
                                    <CalendarDays size={16} />
                                    {formatDate(match.date)}
                                </p>

                                <p>
                                    <Clock size={16} />
                                    {match.time}
                                </p>

                                <p>
                                    <MapPin size={16} />
                                    {match.venue}
                                </p>

                            </div>

                            <div className="schedule-card-footer">

                                <span className="schedule-format-badge">
                                    {match.format} MATCH
                                </span>

                                {match.status === "Upcoming" ? (
                                    <button
                                        className={`schedule-reminder ${
                                            reminders.includes(match.id)
                                                ? "reminded"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            toggleReminder(match.id)
                                        }
                                    >
                                        <Bell size={15} />
                                        {reminders.includes(match.id)
                                            ? "Reminder Set"
                                            : "Set Reminder"}
                                    </button>
                                ) : (
                                    <span className="finished-text">
                                        Match Finished
                                    </span>
                                )}

                            </div>

                        </div>
                    ))
                ) : (
                    <div className="schedule-empty">
                        <CalendarDays size={45} />
                        <h3>No Matches Found</h3>
                        <p>Try another search or filter.</p>
                    </div>
                )}

            </div>

            <div className="schedule-footer">
                <Radio size={16} />
                Stay connected with Krikbuzz Live.
            </div>

        </div>
    );
};

export default Schedule;
