const User = require("../models/User");

exports.updateProfile =
  async (req, res) => {
    try {
      const {
        skills,
        experience,
        price,
        location,
        bio
      } = req.body;

      const chef =
        await User.findByIdAndUpdate(
          req.user.id,
          {
            skills,
            experience,
            price,
            location,
            bio
          },
          { new: true }
        );

      res.json(chef);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };

exports.getProfile =
  async (req, res) => {
    try {
      const chef =
        await User.findById(
          req.user.id
        );

      res.json(chef);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };

exports.getAllChefs =
  async (req, res) => {
    try {
      const chefs =
        await User.find({
          role: "Chef",
          verified: true
        }).select("-password");

      res.json(chefs);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };