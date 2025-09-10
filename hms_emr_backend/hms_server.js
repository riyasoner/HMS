require('dotenv').config()
const express = require('express');
const bodyParser = require('body-parser');
const cors = require("cors");
const path = require('path');
require("./src/services/cronJob")
const http = require('http'); 
const socketIo = require('socket.io'); 

const app = express()
const server = http.createServer(app); 
const io = socketIo(server, {
    cors: {
        origin: "*",  
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

// Export io so you can use it in your controller
module.exports.io = io;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public" )));

app.use(cors({
    credentials: true,
    origin : "*",
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders:[ 'Content-Type','Authorization', 'X-Refresh-Token']
}));

const mainRoutes = require("./src/routes/main.routes")

app.use("/hms",mainRoutes)

app.get("/",(req,res)=>{
    res.send("Hello HMS  web services, Server  is running on port : 7173")
})

server.listen(process.env.PORT || 7173, () => {
    console.log(` HMS Server with Socket.IO running on port ${process.env.PORT || 7173}`);
});
