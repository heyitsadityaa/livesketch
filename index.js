const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const path = require('path')

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
    connectionStateRecovery: {}
})

const port = 9000

io.on('connection', (socket) => {
    console.log("A new user has connected", socket.id);

    // Get total connected clients
    const clientsCount = io.engine.clientsCount;

    io.emit('user-status', `User ${socket.id} connected`);
    io.emit('member-count', clientsCount);

    socket.on('user-message', message => {
        io.emit("message", message)
    })

    socket.on('user-coords', (pos) => {
        io.emit("user-coords", { id: socket.id, ...pos })
    })

    socket.on("canvas-draw", (data) => {
        socket.broadcast.emit("canvas-draw", { id: socket.id, ...data });
    });

    socket.on('disconnect', () => {
        console.log('A user has disconnected', socket.id);
        const clientsCount = io.engine.clientsCount;

        console.log("Total clients connected:", clientsCount);

        io.emit('user-status', `User ${socket.id} disconnected`);
        io.emit('member-count', clientsCount);
    });
})

// Use absolute path based on this file's location
app.use(express.static(path.join(__dirname, 'public')))

app.get('/', (req, res) => {
    // Send the correct absolute file path
    return res.sendFile(path.join(__dirname, 'public/index.html'))
})

server.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})