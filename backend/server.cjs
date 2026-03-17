const express = require("express");
const dgram = require("dgram");

const app = express();
app.use(express.json());

const WIZ_IP = "192.168.0.100";
const WIZ_PORT = 38899;

function sendToLamp(status) {
  const rgb = status === "red"
    ? { r: 255, g: 0, b: 0 }
    : { r: 0, g: 255, b: 0 };

  const payload = {
    method: "setPilot",
    params: {
      state: true,
      dimming: 100,
      ...rgb
    }
  };

  return new Promise((resolve, reject) => {
    const msg = Buffer.from(JSON.stringify(payload));
    const socket = dgram.createSocket("udp4");

    socket.send(msg, 0, msg.length, WIZ_PORT, WIZ_IP, (err) => {
      socket.close();
      if (err) reject(err);
      else resolve();
    });
  });
}
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "http://127.0.0.1:5500");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});
app.post("/status", async (req, res) => {
  try {
    const { status } = req.body;

    if (status !== "red" && status !== "green") {
      return res.status(400).json({ error: "bad status" });
    }

    await sendToLamp(status);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false });
  }
  console.log("STATUS:", req.body);
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});