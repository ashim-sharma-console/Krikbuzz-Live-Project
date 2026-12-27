
import React, { useMemo, useState } from "react";
import {
  FaPaperPlane,
  FaSearch,
  FaHashtag,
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
  { id: "global", name: "Global Cricket Chat", icon: <FaGlobe />, members: 2450, online: 128 },
  { id: "india", name: "Team India", icon: "🇮🇳", members: 1250, online: 86 },
  { id: "ipl", name: "IPL Discussion", icon: <FaFire />, members: 980, online: 64 },
  { id: "t20", name: "T20 World Cup", icon: "🏆", members: 750, online: 42 },
  { id: "test", name: "Test Cricket", icon: "🏏", members: 420, online: 18 },
  { id: "aus", name: "Australia Fans", icon: "🇦🇺", members: 390, online: 21 },
];

const initialMessages = [
  {
    id: 1,
    room: "global",
    name: "Rahul Sharma",
    username: "@rahul_18",
    avatar: "R",
    color: "#ef4444",
    message: "What an incredible match yesterday! Cricket is unpredictable 🔥",
    time: "10:30 AM",
    likes: 12,
  },
  {
    id: 2,
    room: "global",
    name: "Arjun Das",
    username: "@arjun_das",
    avatar: "A",
    color: "#2563eb",
    message: "That last over was absolutely amazing. What a finish!",
    time: "10:32 AM",
    likes: 8,
  },
  {
    id: 3,
    room: "global",
    name: "Priya Singh",
    username: "@priya_s",
    avatar: "P",
    color: "#9333ea",
    message: "Who do you think will win the next big tournament? 🏆",
    time: "10:35 AM",
    likes: 15,
  },
  {
    id: 4,
    room: "global",
    name: "You",
    username: "@you",
    avatar: "Y",
    color: "#059669",
    message: "I am supporting India! 🇮🇳",
    time: "10:38 AM",
    likes: 3,
  },
  {
    id: 5,
    room: "india",
    name: "Rahul Sharma",
    username: "@rahul_18",
    avatar: "R",
    color: "#ef4444",
    message: "Team India is looking strong this season! 🇮🇳",
    time: "10:30 AM",
    likes: 12,
  },
  {
    id: 6,
    room: "ipl",
    name: "Arjun Das",
    username: "@arjun_das",
    avatar: "A",
    color: "#2563eb",
    message: "Which team are you supporting this IPL season?",
    time: "10:32 AM",
    likes: 8,
  },
];

const onlineUsers = [
  { name: "Rahul Sharma", avatar: "R", color: "#ef4444", status: "Watching match" },
  { name: "Priya Singh", avatar: "P", color: "#9333ea", status: "Online" },
  { name: "Arjun Das", avatar: "A", color: "#2563eb", status: "Online" },
  { name: "Rohit Kumar", avatar: "R", color: "#d97706", status: "Online" },
  { name: "Amit Roy", avatar: "A", color: "#0891b2", status: "Online" },
];

const FanChat = () => {
  const [activeRoom, setActiveRoom] = useState("global");
  const [messages, setMessages] = useState(initialMessages);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [likedMessages, setLikedMessages] = useState([]);
  const [mobileUsers, setMobileUsers] = useState(false);

  const currentRoom = rooms.find((room) => room.id === activeRoom);

  const roomMessages = useMemo(() => {
    return messages.filter(
      (msg) =>
        msg.room === activeRoom &&
        (msg.message.toLowerCase().includes(search.toLowerCase()) ||
          msg.name.toLowerCase().includes(search.toLowerCase()))
    );
  }, [messages, activeRoom, search]);

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      room: activeRoom,
      name: "You",
      username: "@you",
      avatar: "Y",
      color: "#059669",
      message: message.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      likes: 0,
    };

    setMessages((prev) => [...prev, newMessage]);
    setMessage("");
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
              <FaCircle /> LIVE COMMUNITY
            </span>
          </div>
          <p>Connect with cricket fans around the world.</p>
        </div>

        <div className="fanchat-header-right">
          <div className="community-online">
            <FaUsers />
            <span>2.4K Fans Online</span>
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
                    <small>{room.online} online</small>
                  </span>

                  <span className="room-online-dot"></span>
                </button>
              ))}
          </div>

          <div className="sidebar-community-card">
            <div className="community-card-icon">
              <FaFire />
            </div>
            <h4>Cricket Community</h4>
            <p>Join thousands of fans and share your passion.</p>
            <div className="community-card-members">
              <FaUsers /> 12.5K Members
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
                  {currentRoom?.online} fans online · {currentRoom?.members} members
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

            {roomMessages.length === 0 && (
              <div className="empty-chat">
                No messages found. Start a conversation!
              </div>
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
              />

              <button
                type="submit"
                className="send-message-btn"
                disabled={!message.trim()}
              >
                <FaPaperPlane />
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
            <h3>Online Fans</h3>
            <span>{onlineUsers.length}</span>
          </div>

          <div className="online-fans-list">
            {onlineUsers.map((user, index) => (
              <div className="online-fan" key={index}>
                <div
                  className="fan-avatar"
                  style={{ background: user.color }}
                >
                  {user.avatar}
                  <span></span>
                </div>
                <div className="fan-info">
                  <strong>{user.name}</strong>
                  <small>{user.status}</small>
                </div>
                <button className="fan-more-btn">
                  <FaEllipsisH />
                </button>
              </div>
            ))}
          </div>

          <div className="chat-trending">
            <h3><FaFire /> Trending Topics</h3>
            {[
              ["#INDvsAUS", "1.2K messages"],
              ["#IPL2027", "850 messages"],
              ["#ViratKohli", "640 messages"],
              ["#CricketNews", "420 messages"],
            ].map(([tag, count]) => (
              <div className="trending-topic" key={tag}>
                <strong>{tag}</strong>
                <small>{count}</small>
              </div>
            ))}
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
