const { Socket } = require("dgram");
const express = require("express");
const http = require("http");
const {server} = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server,{
    cors:{
        origin:"*",
    }
});

io.on("connection",(socket)=>{
    console.log("User Connected :",socket.id);

    socket.on("register", (userId)=>{
        users[userId]= socket.id;
        console.log("Registered users :", users);
    });

    socket.on("Private_message", ({toUserId,message, fromUserId})=>{
        const reciverSocketId =users[toUserId];

        if(reciverSocketId){
            io.to(reciverSocketId).emit("recieve_message",{
                message,
                fromUserId,
            });
        }
    });
    //Disconnect

    socket.io("disconnect",()=>{
        console.log("User disconnected :",socket.id);

        //remove user on disconnect
        for(let userId in users){
            if(users[userId]===socket.id){
                delete userId[userId];
                break;
            }
        }
    });
});

server.listen(3000,()=>{
    console.log("server running on http://localhost:3000")
})