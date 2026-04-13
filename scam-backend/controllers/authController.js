const User = require("../models/User");

// REGISTER USER
exports.registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json({
        success: false,
        message: "User already exists ❌",
      });
    }

    const newUser = new User({ name, email, password });
    await newUser.save();

    res.json({
      success: true,
      message: "User Registered Successfully 🎉",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false });
  }
};

// LOGIN USER
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email, password });

    if (!user) {
      return res.json({
        success: false,
        message: "Invalid Credentials ❌",
      });
    }

    res.json({
      success: true,
      message: "Login Successful ✅",
      user,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false });
  }
};