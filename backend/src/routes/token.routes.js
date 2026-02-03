const express = require("express");
const { generateToken } = require("../agora/token");

const router = express.Router();

router.get("/", (req, res) => {
  const { channelName } = req.query;

  if (!channelName) {
    return res.status(400).json({ error: "channelName required" });
  }

  const token = generateToken(channelName);
  res.json({ token });
});

module.exports = router;
