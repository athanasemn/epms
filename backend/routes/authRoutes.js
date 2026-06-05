const express = require("express");
const router = express.Router();

const {
  login,
  logout,
  checkAuth,
} = require("../controllers/authController");

router.post("/login", login);
router.get("/logout", logout);
router.get("/check", checkAuth);

module.exports = router;