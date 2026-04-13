import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./SignUp.css";
import axios from "axios";

function Signup() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

 
  const [name, setName] = useState(""); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    if (!name || !email || !password) {
      alert("Fill all fields ❌");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/send-otp",
        { email }
      );

      if (res.data.success) {
        alert("OTP sent 📩");
        setStep(2);
      } else {
        alert("Failed to send OTP ❌");
      }
    } catch (err) {
      console.log(err);
      alert("Server error ❌");
    }

    setLoading(false);
  };

 
 const handleVerifyOtp = async () => {
  if (!otp) {
    alert("Enter OTP ❌");
    return;
  }

  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/verify-otp",
      { email, otp }
    );

    if (res.data.success) {
      const registerRes = await axios.post(
        "http://localhost:5000/api/auth/register",
        { name, email, password }
      );

      if (registerRes.data.success) {
        alert("Signup Successful 🎉");

       localStorage.setItem("token", "user-logged-in");
localStorage.setItem("name", name); 

        
        navigate("/");
      }

    } else {
      alert("Invalid OTP ❌");
    }

  } catch (err) {
    alert("Something went wrong ❌");
  }
};

  return (
    <div className="signup-container">
      <div className="signup-box">

        {step === 1 && (
          <>
            <h2>📝 Create Account</h2>

            <input
              type="text"
              placeholder="Full Name"
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleSendOtp} disabled={loading}>
              {loading ? "Sending..." : "Send OTP"}
            </button>

            <p>
              Already have an account? <Link to="/signin">Login</Link>
            </p>
          </>
        )}

        {step === 2 && (
          <>
            <h2>🔐 Verify OTP</h2>

            <p>Enter OTP sent to <b>{email}</b></p>

            <input
              type="number"
              placeholder="Enter OTP"
              onChange={(e) => setOtp(e.target.value)}
            />

            <button onClick={handleVerifyOtp}>
              Verify & Signup
            </button>

            <button onClick={() => setStep(1)}>Back</button>
          </>
        )}

      </div>
    </div>
  );
}

export default Signup;