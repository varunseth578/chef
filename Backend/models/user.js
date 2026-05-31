const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true
    },

    phone: {
      type: String
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ["Chef", "Customer"],
      required: true
    },

    otp: String,

    verified: {
      type: Boolean,
      default: false
    },

    skills: {
      type: String,
      default: ""
    },

    experience: {
      type: Number,
      default: 0
    },

    price: {
      type: Number,
      default: 0
    },

    location: {
      type: String,
      default: ""
    },

    bio: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);