const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const app = express();
const server = http.createServer(app);
const io = socketIo(server);
const PORT = 3000;
app.use(express.static(path.join(__dirname, 'public')))

app.get('/admin',(req,res)=>{
res.sendFile(__dirname + '/public/admin.html')
})    

    let socketCON=new Set()
io.on('connection', onConnected) 
function onConnected(socket){
    console.log('connection',socket.id)
    socketCON.add(socket.id)
        socket.on("msg",(data)=>{
    console.log(data)
    socket.broadcast.emit('msg',data)
})
}



server.listen(PORT, () => {
    console.log(`http://localhost:${PORT}/chat`);
    console.log(`server on port 3000`);

});