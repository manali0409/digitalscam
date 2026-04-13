require("dotenv").config();

const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Groq = require("groq-sdk");

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect("mongodb://127.0.0.1:27017/scamDB")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log(err));


const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});

const User = mongoose.model("User", userSchema);


const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});


let otpStore = {};

app.post("/api/auth/send-otp", async (req, res) => {
  const { email } = req.body;

  
  if (!email) {
    return res.send({
      success: false,
      message: "Email is required ❌",
    });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[email] = otp;

  console.log("OTP GENERATED:", otp);

  try {
    
    console.log("EMAIL:", process.env.EMAIL_USER);
    console.log(
      "PASS:",
      process.env.EMAIL_PASS ? "Loaded ✅" : "Missing ❌"
    );

    
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    
    await transporter.verify();
    console.log("SMTP READY ✅");

    await transporter.sendMail({
      from: `"Scam Awareness" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your OTP Code 🔐",
      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h2>OTP Verification</h2>
          <p>Your OTP is:</p>
          <h1 style="color:#ef4444;">${otp}</h1>
          <p>This OTP will expire soon.</p>
        </div>
      `,
    });

    console.log("MAIL SENT SUCCESS ✅");

    res.send({
      success: true,
      message: "OTP sent successfully 📩",
    });

  } catch (err) {
    console.log("EMAIL ERROR ❌:", err.message);

    res.send({
      success: false,
      message: err.message,
    });
  }
});


app.post("/api/auth/verify-otp", (req, res) => {
  const { email, otp } = req.body;

  if (otpStore[email] === otp) {
    res.send({ success: true });
  } else {
    res.send({ success: false });
  }
});

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.send({
        success: false,
        message: "User already exists ❌",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    res.send({
      success: true,
      message: "User registered successfully 🎉",
    });

  } catch (error) {
    console.log("REGISTER ERROR ❌:", error.message);
    res.send({
      success: false,
      message: "Server error ❌",
    });
  }
});


app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) return res.send({ success: false });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) return res.send({ success: false });

    const token = jwt.sign(
      { id: user._id },
      "secretkey123",
      { expiresIn: "1d" }
    );

    res.send({
  success: true,
  token,
  name: user.name, 
});

  } catch (err) {
    console.log("LOGIN ERROR ❌:", err.message);
    res.send({ success: false });
  }
});


app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content:
            "You are a scam awareness assistant. Always reply ONLY in English. Do not use Hindi or Gujarati. Give clear, short, and structured answers with bullet points if needed.",
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    const reply =
      completion?.choices?.[0]?.message?.content || "No response";

    res.send({ reply });

  } catch (err) {
    console.log("GROQ ERROR ❌:", err.message);
    res.send({ reply: "Server error 😢" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000 🚀"));