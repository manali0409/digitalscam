  import "./Home.css";
  import { useNavigate } from "react-router-dom";
  import { useEffect, useState } from "react";

  function Home() {
    const navigate = useNavigate();

    const [userName, setUserName] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    
    useEffect(() => {
      const token = localStorage.getItem("token");
      const name = localStorage.getItem("name");

      if (token) {
        setIsLoggedIn(true);
        localStorage.getItem("name")
      }
    }, []);

   
    const handleProtectedRoute = (path) => {
      const token = localStorage.getItem("token");

      if (!token) {
        localStorage.setItem("redirectPath", path);
        alert("⚠️ Please register or login first!");
        navigate("/signup");
        return;
      }

      navigate(path);
    };

    
    const handleLogout = () => {
      localStorage.removeItem("token");
      localStorage.removeItem("name");
      setIsLoggedIn(false);
      navigate("/signin");
    };

    return (
      <div className="home-container">

        
        
        <header className="header">

         
         
          <div className="auth-group">

           
           {isLoggedIn && userName && (
  <span style={{ marginRight: "10px", fontWeight: "500" }}>
    👤 {userName}
  </span>
)}

            {!isLoggedIn ? (
              <>
                <button
                  className="signup-btn"
                  onClick={() => navigate("/signup")}
                >
                  Sign up
                </button>

                <button
                  className="login-btn"
                  onClick={() => navigate("/signin")}
                >
                  Sign in
                </button>
              </>
            ) : (
              <button className="login-btn" onClick={handleLogout}>
                Logout
              </button>
            )}

          </div>

          <h1>🛡 Digital Scam Awareness</h1>
          <p>Stay alert. Stay safe. Protect your money & identity.</p>

        </header>

       
        <section className="hero">
          <h2>Protect Yourself from Online Fraud 🚨</h2>
          <p>
            Learn about common scams like UPI, OTP, phishing & video scams.
          </p>

          <button
            className="btn"
            onClick={() => handleProtectedRoute("/upi")}
          >
            Explore Scams
          </button>
        </section>

        
        <section className="grid">

          <div
            className="card"
            onClick={() => handleProtectedRoute("/upi")}
          >
            <h3>📱 UPI Scam</h3>
            <p>Fake payment requests & QR fraud.</p>
          </div>

          <div
            className="card"
            onClick={() => handleProtectedRoute("/otp")}
          >
            <h3>📩 OTP Scam</h3>
            <p>Never share OTP with anyone.</p>
          </div>

          <div
            className="card"
            onClick={() => handleProtectedRoute("/video")}
          >
            <h3>🎥 Video Call Scam</h3>
            <p>Blackmail using fake video calls.</p>
          </div>

          <div
            className="card"
            onClick={() => handleProtectedRoute("/phishing")}
          >
            <h3>🔗 Phishing Scam</h3>
            <p>Fake links steal your data.</p>
          </div>

        </section>

        
        <section className="tips-section">
          <h2>🔐 Safety Tips</h2>
          <ul>
            <li>❌ Never share OTP or passwords</li>
            <li>❌ Do not click unknown links</li>
            <li>✅ Always verify before payment</li>
            <li>✅ Use official apps only</li>
          </ul>
        </section>

      </div>
    );
  }

  export default Home;