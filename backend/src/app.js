// const express = require("express");
// const cors = require("cors");
// const roomRoutes = require("./routes/room.routes");

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/api/room", roomRoutes);

// app.get("/", (req, res) => {
//   res.send("Backend working");
// });

// module.exports = app;
// // 


const express = require("express");
const cors = require("cors");

const roomRoutes = require("./routes/room.routes");
const tokenRoutes = require("./routes/token.routes");
const recordingRoutes = require("./routes/recording.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/room", roomRoutes);
app.use("/api/token", tokenRoutes);
app.use("/api/recording", recordingRoutes);

module.exports = app;
