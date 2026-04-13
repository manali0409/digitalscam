import "./Scam.css";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FaLock, FaShieldAlt, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Otp() {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [currentChat, setCurrentChat] = useState([]);
  const [showHome, setShowHome] = useState(true);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentChat]);

  const createNewChat = () => {
    if (currentChat.length > 0) {
      setChats([currentChat, ...chats]);
    }
    setCurrentChat([]);
    setShowHome(true);
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    setShowHome(false);

    const updatedChat = [...currentChat, { role: "user", text: message }];
    setCurrentChat(updatedChat);
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message: `Answer about OTP scam: ${message}`,
      });

      setCurrentChat([
        ...updatedChat,
        { role: "bot", text: res.data.reply },
      ]);
    } catch {
      setCurrentChat([
        ...updatedChat,
        { role: "bot", text: "Error 😢" },
      ]);
    }
  };

  return (
    <div className="app">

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

        <button className="new-chat-btn" onClick={createNewChat}>
          + New Chat
        </button>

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
              <FaLock className="chat-icon" />
              {chat[0]?.text?.slice(0, 20) || "OTP Chat"}
            </div>
          ))}
        </div>

      </div>

      <div className="main">
        {showHome ? (
          <div className="home">
            <div className="title">
              <FaShieldAlt className="title-icon" />
              <h1>OTP SCAM</h1>
            </div>

            <div className="cards">
              <div className="card">
                <h3>What is OTP Scam?</h3>
                <p>Fraudsters ask OTP to steal money</p>
              </div>

              <div className="card">
                <h3>Common Tricks</h3>
                <p>Fake bank calls</p>
                <p>Lottery scams</p>
              </div>

              <div className="card">
                <h3>Safety Tips</h3>
                <p>Never share OTP</p>
                <p>Banks never ask OTP</p>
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

        <div className="input-box">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Ask about OTP scam..."
          />
          <button onClick={sendMessage}>➤</button>
        </div>
      </div>
    </div>
  );
}

export default Otp;