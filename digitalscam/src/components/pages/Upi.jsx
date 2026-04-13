import "./Scam.css";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FaMobileAlt, FaUniversity, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Upi() {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [currentChat, setCurrentChat] = useState([]);
  const [showHome, setShowHome] = useState(true);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentChat]);

  // CREATE NEW CHAT
  const createNewChat = () => {
    if (currentChat.length > 0) {
      setChats([currentChat, ...chats]);
    }
    setCurrentChat([]);
    setShowHome(true);
  };

  // SEND MESSAGE
  const sendMessage = async () => {
    if (!message.trim()) return;

    setShowHome(false);

    const updatedChat = [...currentChat, { role: "user", text: message }];
    setCurrentChat(updatedChat);
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message,
      });

      const finalChat = [
        ...updatedChat,
        { role: "bot", text: res.data.reply },
      ];

      setCurrentChat(finalChat);
    } catch {
      const finalChat = [
        ...updatedChat,
        { role: "bot", text: "Error 😢" },
      ];

      setCurrentChat(finalChat);
    }
  };

  return (
    <div className="app">

      {/* SIDEBAR */}
      <div className="sidebar">

        {/* BACK BUTTON */}
        <button
          className="new-chat-btn back-btn"
          onClick={() => {
            setCurrentChat([]);
            setShowHome(true);
            navigate("/");
          }}
        >
          <FaArrowLeft /> Back
        </button>

        {/* NEW CHAT */}
        <button className="new-chat-btn" onClick={createNewChat}>
          + New Chat
        </button>

        {/* CHAT LIST */}
        <div className="chat-list">
          {chats.map((chat, index) => (
            <div
              key={index}
              className="chat-item"
              onClick={() => {
                setCurrentChat(chat);
                setShowHome(false);
              }}
            >
              <FaMobileAlt className="chat-icon" />
              <span>{chat[0]?.text?.slice(0, 20) || "UPI Chat"}</span>
            </div>
          ))}
        </div>

      </div>

      {/* MAIN */}
      <div className="main">

        {showHome ? (
          <div className="home">

            <div className="title">
              <FaUniversity className="title-icon" />
              <h1>UPI SCAM</h1>
            </div>

            <div className="cards">
              <div className="card">
                <h3>UPI Scam Types</h3>
                <p>Fake payment request scam</p>
                <p>QR code fraud</p>
                <p>Collect request trick</p>
              </div>

              <div className="card">
                <h3>How Scammers Work</h3>
                <p>Fake payment links</p>
                <p>QR tricks</p>
                <p>Collect approval fraud</p>
              </div>

              <div className="card">
                <h3>Safety Tips</h3>
                <p>Never share PIN</p>
                <p>Do not scan unknown QR</p>
                <p>Verify before paying</p>
              </div>
            </div>

          </div>
        ) : (
          <div className="messages">
            {currentChat.map((c, i) => (
              <div key={i} className={`message ${c.role}`}>
                {c.text.split("\n").map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            ))}
            <div ref={bottomRef}></div>
          </div>
        )}

        {/* INPUT */}
        <div className="input-box">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Message..."
          />
          <button onClick={sendMessage}>➤</button>
        </div>

      </div>
    </div>
  );
}

export default Upi;