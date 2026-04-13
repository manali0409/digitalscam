import { Routes, Route } from "react-router-dom";
import Signup from "./Signup/Signup.jsx";
import Home from "./components/Home/Home.jsx";
import Signin from "./components/Signin/Signin.jsx";

import Otp from "./components/pages/Otp.jsx";
import Phishing from "./components/pages/Phishing.jsx";
import Upi from "./components/pages/Upi.jsx";
import Video from "./components/pages/Video.jsx";

function App() {
  return (
    <Routes>
      
      <Route path="/" element={<Home />} />

      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/upi" element={<Upi />} />
      <Route path="/otp" element={<Otp />} />
      <Route path="/video" element={<Video />} />
      <Route path="/phishing" element={<Phishing />} />
    </Routes>
  );
}

export default App;