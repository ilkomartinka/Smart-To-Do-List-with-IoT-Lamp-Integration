import dgram from "dgram";

const WIZ_IP = "192.168.0.114"; // ← наш кандидат
const PORT = 38899;

const payload = {
  method: "setPilot",
  params: {
    state: true,
    r: 255,
    g: 0,
    b: 0,
    dimming: 100
  }
};

const msg = Buffer.from(JSON.stringify(payload));
const socket = dgram.createSocket("udp4");

socket.send(msg, 0, msg.length, PORT, WIZ_IP, (err) => {
  if (err) console.error(err);
  else console.log("Sent!");
  socket.close();
});