
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  FaPaperPlane,
  FaSearch,
  FaGlobe,
  FaUsers,
  FaFire,
  FaSmile,
  FaThumbsUp,
  FaEllipsisH,
  FaCircle,
  FaArrowLeft,
  FaPlus,
  FaImage,
  FaBell,
} from "react-icons/fa";
import "./FanChat.css";

const rooms = [
  { id: "global", name: "Global Cricket Chat", icon: <FaGlobe /> },
  { id: "india", name: "Team India", icon: "🇮🇳" },
  { id: "ipl", name: "IPL Discussion", icon: <FaFire /> },
  { id: "t20", name: "T20 World Cup", icon: "🏆" },
  { id: "test", name: "Test Cricket", icon: "🏏" },
  { id: "aus", name: "Australia Fans", icon: "🇦🇺" },
];

const API = (import.meta.env.VITE_API_URL || "http://localhost:8000")
  .replace(/\/+$/, "");
const WS = import.meta.env.VITE_WS_URL;
const MESSAGE_COLORS = ["#ef4444", "#2563eb", "#9333ea", "#059669", "#d97706", "#0891b2"];

const buildChatWebSocketUrl = (roomId) => {
  const url = new URL(WS || API);

  url.pathname = "/ws";
  if (!WS) url.search = "";

  if (url.protocol === "http:" || url.protocol === "https:") {
    url.protocol = url.protocol === "https:" || window.location.protocol === "https:"
      ? "wss:"
      : "ws:";
  } else if (url.protocol === "ws:" && window.location.protocol === "https:") {
    url.protocol = "wss:";
  }

  url.hash = "";
  url.searchParams.set("roomId", roomId);
  return url.toString();
};

const normalizeMessage = (item) => {
  const name = item.name || "Cricket Fan";
  const id = String(item.id || item._id);
  const createdAt = item.createdAt ? new Date(item.createdAt) : null;

  return {
    id,
    room: item.room || item.matchId,
    name,
    username: item.username || "@fan",
    avatar: item.avatar || name.trim().charAt(0).toUpperCase() || "F",
    color: item.color || MESSAGE_COLORS[name.charCodeAt(0) % MESSAGE_COLORS.length],
    message: item.message || item.text || "",
    createdAt: item.createdAt || null,
    time: createdAt && !Number.isNaN(createdAt.getTime())
      ? createdAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      : item.time || "",
    likes: Number(item.likes) || 0,
  };
};

const FanChat = () => {
  const [activeRoom, setActiveRoom] = useState("global");
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [likedMessages, setLikedMessages] = useState([]);
  const [mobileUsers, setMobileUsers] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState("");
  const [connectionStatus, setConnectionStatus] = useState("connecting");
  const [onlineCount, setOnlineCount] = useState(0);
  const [communityStats, setCommunityStats] = useState(null);
  const [communityError, setCommunityError] = useState("");

  const currentRoom = rooms.find((room) => room.id === activeRoom);

  useEffect(() => {
    let active = true;

    const loadCommunityStats = async () => {
      const token = localStorage.getItem("accessToken") || localStorage.getItem("token");

      try {
        const { data } = await axios.get(`${API}/api/chat/community/stats`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {}
        });

        if (
          !data.success ||
          !Array.isArray(data.rooms) ||
          !Array.isArray(data.trending)
        ) {
          throw new Error(data.message || "Invalid community stats response");
        }

        if (active) {
          setCommunityStats(data);
          setCommunityError("");
        }
      } catch (error) {
        if (active) {
          setCommunityError(
            error.response?.data?.message ||
            error.message ||
            "Unable to load community stats"
          );
        }
      }
    };

    loadCommunityStats();
    const refreshTimer = window.setInterval(loadCommunityStats, 30000);

    return () => {
      active = false;
      window.clearInterval(refreshTimer);
    };
  }, []);

  useEffect(() => {
    let active = true;
    let socket;
    let retryTimer;
    let historyRequestActive = false;
    const token = localStorage.getItem("accessToken") || localStorage.getItem("token");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    setMessages([]);
    setLoadingMessages(true);
    setChatError("");
    setConnectionStatus("connecting");
    setOnlineCount(0);

    const loadHistory = () => axios.get(`${API}/api/chat/${activeRoom}/messages`, { headers })
      .then(({ data }) => {
        if (!data.success || !Array.isArray(data.messages)) {
          throw new Error(data.message || "Invalid chat history response");
        }
        if (active) {
          const history = data.messages.map(normalizeMessage);
          setMessages((current) => {
            const merged = new Map();
            [...history, ...current.filter((item) => item.room === activeRoom)].forEach((item) => {
              if (!merged.has(item.id)) merged.set(item.id, item);
            });
            return [...merged.values()].sort((first, second) =>
              new Date(first.createdAt || 0) - new Date(second.createdAt || 0)
            );
          });
          setChatError("");
        }
      });

    const refreshHistory = async () => {
      if (!active || historyRequestActive) return;

      historyRequestActive = true;
      try {
        await loadHistory();
      } catch (error) {
        if (active) {
          setChatError(error.response?.data?.message || error.message || "Unable to load chat");
        }
      } finally {
        historyRequestActive = false;
        if (active) setLoadingMessages(false);
      }
    };

    refreshHistory();
    const historyRefreshTimer = window.setInterval(refreshHistory, 5000);

    const scheduleReconnect = () => {
      if (!active || retryTimer) return;
      retryTimer = window.setTimeout(() => {
        retryTimer = null;
        connect();
      }, 2000);
    };

    const connect = () => {
      if (!active) return;

      try {
        socket = new WebSocket(buildChatWebSocketUrl(activeRoom));
      } catch (error) {
        console.error("Unable to create chat WebSocket:", error);
        setConnectionStatus("offline");
        scheduleReconnect();
        return;
      }

      socket.onopen = () => {
        if (active) {
          setConnectionStatus("connected");
          refreshHistory();
        }
      };
      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.roomId === activeRoom && data.type === "chat:connected") {
            setOnlineCount(Number(data.onlineCount) || 0);
            return;
          }
          if (data.roomId === activeRoom && data.type === "chat:presence") {
            setOnlineCount(Number(data.onlineCount) || 0);
            return;
          }
          if (data.type !== "chat" || data.room !== activeRoom) return;

          const incoming = normalizeMessage(data);
          setMessages((current) => current.some((item) => item.id === incoming.id)
            ? current
            : [...current, incoming]);
        } catch (error) {
          console.error("Invalid chat message:", error);
        }
      };
      socket.onerror = () => {
        if (active) setConnectionStatus("offline");
      };
      socket.onclose = () => {
        if (active) {
          setConnectionStatus("offline");
          scheduleReconnect();
        }
      };
    };

    connect();

    return () => {
      active = false;
      window.clearTimeout(retryTimer);
      window.clearInterval(historyRefreshTimer);
      if (socket) {
        socket.onclose = null;
        socket.close();
      }
    };
  }, [activeRoom]);

  const roomMessages = useMemo(() => {
    return messages.filter(
      (msg) =>
        msg.room === activeRoom &&
        (msg.message.toLowerCase().includes(search.toLowerCase()) ||
          msg.name.toLowerCase().includes(search.toLowerCase()))
    );
  }, [messages, activeRoom, search]);

  const sendMessage = async (e) => {
    e.preventDefault();

    const text = message.trim();
    if (!text || sending) return;

    const token = localStorage.getItem("accessToken") || localStorage.getItem("token");
    if (!token) {
      setChatError("Please sign in again to send a message.");
      return;
    }

    setSending(true);
    setChatError("");

    try {
      const { data } = await axios.post(
        `${API}/api/chat/${activeRoom}/messages`,
        { text },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (!data.success || !data.message) {
        throw new Error(data.message || "Unable to send message");
      }

      const sent = normalizeMessage(data.message);
      setMessages((current) => current.some((item) => item.id === sent.id)
        ? current
        : [...current, sent]);
      setMessage("");
    } catch (error) {
      setChatError(error.response?.data?.message || error.message || "Unable to send message");
    } finally {
      setSending(false);
    }
  };

  const toggleLike = (id) => {
    setLikedMessages((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const handleEmoji = (emoji) => {
    setMessage((prev) => prev + emoji);
  };

  return (
    <div className="fanchat-page">
      {/* Header */}
      <div className="fanchat-header">
        <div>
          <div className="fanchat-title">
            <h1>FanChat</h1>
            <span className="chat-live-badge">
              <FaCircle /> {connectionStatus === "connected"
                ? "LIVE COMMUNITY"
                : connectionStatus === "connecting"
                  ? "CONNECTING"
                  : "RECONNECTING"}
            </span>
          </div>
          <p>Connect with cricket fans around the world.</p>
        </div>

        <div className="fanchat-header-right">
          <div className="community-online">
            <FaUsers />
            <span>
              {connectionStatus === "connected"
                ? `${onlineCount} online now`
                : "Community reconnecting"}
            </span>
          </div>
          <button className="chat-icon-btn" title="Notifications">
            <FaBell />
          </button>
        </div>
      </div>

      {/* Chat Layout */}
      <div className="fanchat-layout">

        {/* Left Sidebar */}
        <aside className="chat-sidebar">
          <div className="sidebar-heading">
            <h3>Community</h3>
            <button className="chat-icon-btn">
              <FaPlus />
            </button>
          </div>

          <div className="chat-sidebar-search">
            <FaSearch />
            <input
              placeholder="Search rooms..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="chat-section-label">CHAT ROOMS</div>

          <div className="chat-room-list">
            {rooms
              .filter((room) =>
                room.name.toLowerCase().includes(search.toLowerCase())
              )
              .map((room) => (
                <button
                  key={room.id}
                  className={`chat-room ${
                    activeRoom === room.id ? "active" : ""
                  }`}
                  onClick={() => {
                    setActiveRoom(room.id);
                    setSearch("");
                  }}
                >
                  <span className="room-icon">{room.icon}</span>

                  <span className="room-details">
                    <strong>{room.name}</strong>
                    <small>
                      {communityStats
                        ? `${(communityStats.rooms.find((item) => item.id === room.id)?.participants || 0).toLocaleString()} active fans`
                        : communityError ? "Stats unavailable" : "Loading stats..."}
                    </small>
                  </span>

                  <span
                    className={`room-online-dot ${
                      activeRoom === room.id &&
                      connectionStatus === "connected" &&
                      onlineCount > 0
                        ? "is-online"
                        : ""
                    }`}
                  ></span>
                </button>
              ))}
          </div>

          <div className="sidebar-community-card">
            <div className="community-card-icon">
              <FaFire />
            </div>
            <h4>Cricket Community</h4>
            <p>Fans who have joined the cricket conversation.</p>
            <div className="community-card-members">
              <FaUsers />
              {communityStats
                ? `${communityStats.participants.toLocaleString()} active fans`
                : communityError ? "Stats unavailable" : "Loading community..."}
            </div>
          </div>
        </aside>

        {/* Main Chat */}
        <main className="chat-main">

          {/* Chat Header */}
          <div className="chat-main-header">
            <div className="chat-main-room">
              <button
                className="mobile-back-btn"
                onClick={() => setMobileUsers(!mobileUsers)}
              >
                <FaArrowLeft />
              </button>

              <div className="main-room-icon">
                {currentRoom?.icon}
              </div>

              <div>
                <h3>{currentRoom?.name}</h3>
                <p>
                  <span className="online-indicator"></span>
                  {connectionStatus === "connected"
                    ? "Live chat connected"
                    : connectionStatus === "connecting"
                      ? "Connecting to chat..."
                      : "Reconnecting to chat..."}
                </p>
              </div>
            </div>

            <div className="chat-main-actions">
              <div className="chat-search-box">
                <FaSearch />
                <input
                  placeholder="Search messages"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <button
                className="chat-icon-btn"
                onClick={() => setMobileUsers(!mobileUsers)}
                title="Online members"
              >
                <FaUsers />
              </button>
              <button className="chat-icon-btn">
                <FaEllipsisH />
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="chat-messages">
            <div className="chat-date-divider">
              <span>TODAY</span>
            </div>

            <div className="chat-welcome">
              <div className="welcome-icon">🏏</div>
              <h3>Welcome to {currentRoom?.name}!</h3>
              <p>
                This is the beginning of your cricket conversation.
                Be respectful and enjoy the game!
              </p>
            </div>

            {chatError && <div className="chat-error" role="alert">{chatError}</div>}

            {loadingMessages && (
              <div className="empty-chat">Loading messages...</div>
            )}

            {roomMessages.length === 0 && (
              !loadingMessages && (
                <div className="empty-chat">
                  No messages yet. Start a conversation!
                </div>
              )
            )}

            {roomMessages.map((msg) => (
              <div className="chat-message" key={msg.id}>
                <div
                  className="chat-avatar"
                  style={{ background: msg.color }}
                >
                  {msg.avatar}
                </div>

                <div className="message-content">
                  <div className="message-user-info">
                    <strong>{msg.name}</strong>
                    <span>{msg.username}</span>
                    <small>{msg.time}</small>
                  </div>

                  <div className="message-text">{msg.message}</div>

                  <div className="message-actions">
                    <button
                      className={
                        likedMessages.includes(msg.id) ? "liked" : ""
                      }
                      onClick={() => toggleLike(msg.id)}
                    >
                      <FaThumbsUp />
                      {msg.likes +
                        (likedMessages.includes(msg.id) ? 1 : 0)}
                    </button>

                    <button onClick={() => setMessage(`@${msg.username.replace("@", "")} `)}>
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <form className="chat-input-area" onSubmit={sendMessage}>
            <div className="chat-input-wrapper">
              <div className="chat-input-tools">
                <button
                  type="button"
                  title="Add emoji"
                  onClick={() => handleEmoji(" 😀")}
                >
                  <FaSmile />
                </button>
                <button
                  type="button"
                  title="Add cricket emoji"
                  onClick={() => handleEmoji(" 🏏")}
                >
                  <FaImage />
                </button>
              </div>

              <input
                type="text"
                placeholder={`Message in ${currentRoom?.name}...`}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={500}
              />

              <button
                type="submit"
                className="send-message-btn"
                disabled={!message.trim() || sending}
              >
                {sending ? "…" : <FaPaperPlane />}
              </button>
            </div>
            <div className="chat-input-footer">
              <span>Be respectful. Keep the cricket spirit alive!</span>
              <span>Press Enter to send</span>
            </div>
          </form>
        </main>

        {/* Right Sidebar */}
        <aside className={`chat-right-sidebar ${mobileUsers ? "show" : ""}`}>
          <div className="online-fans-heading">
            <h3>Online now</h3>
            <span>
              {connectionStatus === "connected" ? onlineCount : "..."}
            </span>
          </div>

          <div className="online-fans-list">
            <div className="chat-presence-note">
              <FaUsers />
              <p>
                {connectionStatus === "connected"
                  ? `${onlineCount} connection${onlineCount === 1 ? "" : "s"} in this room now.`
                  : "Connect to the room to see live presence."}
              </p>
            </div>
          </div>

          <div className="chat-trending">
            <h3><FaFire /> Trending Topics</h3>
            {communityStats?.trending.map(({ tag, messages: count }) => (
              <div className="trending-topic" key={tag}>
                <strong>{tag}</strong>
                <small>{count} messages</small>
              </div>
            ))}
            {communityStats?.trending.length === 0 && (
              <div className="trending-topic">
                <small>No trending hashtags yet.</small>
              </div>
            )}
            {!communityStats && (
              <div className="trending-topic">
                <small>{communityError || "Loading trending topics..."}</small>
              </div>
            )}
          </div>

          <div className="chat-guidelines">
            <h4>Community Guidelines</h4>
            <p>✓ Respect every cricket fan.</p>
            <p>✓ No spam or abusive messages.</p>
            <p>✓ Keep discussions cricket-related.</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default FanChat;
