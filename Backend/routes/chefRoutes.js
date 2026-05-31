const express = require("express");

const router =
  express.Router();

const auth =
  require(
    "../middleware/authMiddleware"
  );

const {
  updateProfile,
  getProfile,
  getAllChefs
} = require(
  "../controllers/chefController"
);

router.get(
  "/all",
  getAllChefs
);

router.get(
  "/profile",
  auth,
  getProfile
);

router.put(
  "/profile",
  auth,
  updateProfile
);

module.exports = router;