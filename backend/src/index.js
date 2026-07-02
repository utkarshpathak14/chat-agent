import express from "express";
import http from "http";
import cors from "cors";
// import userRoutes from "./routes/user";
import { Server } from "socket.io";
import agent from "./service/agent";

const app = express();
const server = http.createServer(app);
const port = 5000;

app.use(express.json());
app.use(cors());

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000", // Your React app's URL
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);
  socket.on("send_message", async (data) => {
    console.log("Message received:", data);
    try {
      const agentReply = await agent(data.message,socket.id);
      console.log("Agent reply:", agentReply);
      socket.emit("receive_message", { message: agentReply, userId: socket.id });
    } catch (error) {
      console.error("Error in agent:", error);
    }
  });

  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
