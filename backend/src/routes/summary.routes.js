router.post("/generate", async (req, res) => {
  const transcript = await speechToText(audioFile);
  const summary = await generateSummary(transcript);
  res.json({ summary });
});


