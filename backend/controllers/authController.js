const db = require("../config/db");
const bcrypt = require("bcrypt");

/**
 * LOGIN
 */
const login = (req, res) => {
  const { username, password } = req.body;

  // Validation
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "Username and password are required",
    });
  }

  const sql = "SELECT * FROM users WHERE username = ?";

  db.query(sql, [username], async (err, results) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        success: false,
        message: err.sqlMessage || "Database error",
      });
    }

    if (results.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password",
      });
    }

    const user = results[0];

    try {
      const isMatch = await bcrypt.compare(
        password,
        user.password
      );

      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid username or password",
        });
      }

      req.session.user = {
        id: user.id,
        username: user.username,
      };

      return res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
          id: user.id,
          username: user.username,
        },
      });
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        success: false,
        message: "Authentication error",
      });
    }
  });
};

/**
 * LOGOUT
 */
const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Logout failed",
      });
    }

    res.clearCookie("connect.sid");

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  });
};

/**
 * CHECK AUTHENTICATION
 */
const checkAuth = (req, res) => {
  if (req.session.user) {
    return res.status(200).json({
      authenticated: true,
      user: req.session.user,
    });
  }

  return res.status(401).json({
    authenticated: false,
    message: "Not authenticated",
  });
};

module.exports = {
  login,
  logout,
  checkAuth,
};