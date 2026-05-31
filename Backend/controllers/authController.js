const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const sendEmail =
  require("../utils/sendEmail");

const generateOTP =
  require("../utils/generateOTP");

exports.register = async (
  req,
  res
) => {
  try {
    const {
      name,
      email,
      phone,
      password,
      role
    } = req.body;

    const existingUser =
      await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists"
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const otp = generateOTP();

    const user = await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
      role,
      otp
    });

    await sendEmail(
      email,
      "ChefConnect OTP",
      `Your OTP is ${otp}`
    );

    res.status(201).json({
      success: true,
      message: "OTP_SENT"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.verifyOTP = async (
  req,
  res
) => {
  try {
    const { email, otp } =
      req.body;

    const user =
      await User.findOne({
        email
      });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (user.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: "INVALID_OTP"
      });
    }

    user.verified = true;
    user.otp = null;

    await user.save();

    res.json({
      success: true,
      message: "SUCCESS"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.login = async (
  req,
  res
) => {
  try {
    const { email, password } =
      req.body;

    const user =
      await User.findOne({
        email
      });

    if (!user) {
      return res.status(400).json({
        success: false,
        message:
          "INVALID_CREDENTIALS"
      });
    }

    if (!user.verified) {
      return res.status(400).json({
        success: false,
        message:
          "NOT_VERIFIED"
      });
    }

    const match =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!match) {
      return res.status(400).json({
        success: false,
        message:
          "INVALID_CREDENTIALS"
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    res.json({
      success: true,
      token,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};