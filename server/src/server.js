import dotenv from "dotenv";
import http from "http";
import app from "./app.js";
import { initSocket } from "./socket/index.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

initSocket(server);

server.listen(PORT, () => {
  console.log(`Chatty API running on port ${PORT}`);
});


