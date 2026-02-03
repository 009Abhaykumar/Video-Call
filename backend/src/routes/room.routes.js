// const express = require("express");
// const { v4: uuidv4 } = require("uuid");

// const router = express.Router();

// router.post("/create", (req  , res   ) => {
//   const roomId = uuidv4();
//   res.json({ roomId });
// });

// router.post("/start", async (req, res) => {
//   const { roomId } = req.body;

//   // Agora Cloud Recording API call
//   res.json({
//     message: "Recording started",
//   });
// });

// module.exports = router;



const express = require("express");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

router.post("/create", (req, res) => {
  const roomId = uuidv4();
  res.json({ roomId });
});

module.exports = router;
