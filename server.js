const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log(`Socket ID ${socket.id} is present.`);
  io.emit("message", `Socket ID ${socket.id} is present.`);

  socket.on("raiseHand", () => {
    io.emit("message", `Socket ID ${socket.id} raised hand!`);
  });

  socket.on("disconnect", () => {
    io.emit("message", `Socket ID ${socket.id} left.`);
  });
});

server.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});
