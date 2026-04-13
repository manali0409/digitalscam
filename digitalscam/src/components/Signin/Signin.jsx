import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./signIn.css";
import axios from "axios";

function Signin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      console.log("LOGIN RESPONSE:", res.data);

      if (res.data.success) {
       
       localStorage.setItem("token", res.data.token);
localStorage.setItem("name", res.data.name);
        

        
        const redirectPath = localStorage.getItem("redirectPath");

        if (redirectPath) {
          navigate(redirectPath);
          localStorage.removeItem("redirectPath");
        } else {
          navigate("/");
        }

      } else {
        alert("Invalid credentials ❌");
      }

    } catch (err) {
      console.log(err);
      alert("Server error ❌");
    }
  };

  return (
    <div className="signin-container">
      <div className="signin-box">
        <h2>🔐 Sign In</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>

        <p>
          Don't have an account? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}

export default Signin;