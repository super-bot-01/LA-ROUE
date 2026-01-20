const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let participants = [];

app.get("/participants", (req, res) => {
  res.json(participants);
});

app.post("/participants", (req, res) => {
  participants = req.body.participants || [];
  res.json({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("API active"));
