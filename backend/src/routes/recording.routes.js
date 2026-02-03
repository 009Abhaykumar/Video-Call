const express = require("express");
const {
  startRecording,
  stopRecording,
} = require("../agora/recording");

const router = express.Router();

router.post("/start", async (req, res) => {
  const { roomId } = req.body;
  await startRecording(roomId);
  res.json({ status: "recording started" });
});

router.post("/stop", async (req, res) => {
  const { roomId } = req.body;
  await stopRecording(roomId);
  res.json({ status: "recording stopped" });
});

module.exports = router;
