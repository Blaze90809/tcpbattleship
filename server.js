const port = 3000;
const host = '127.0.0.1';
const net = require('net');

const server = net.createServer((socket) => {
    console.log('New TCP connection established');

    socket.setKeepAlive(true, 60000); // Enable keep-alive with a 60-second initial delay

    socket.on('data', (data) => {
        console.log(`Received from client: ${data.toString()}`);
        socket.write(`Server received: ${data.toString()}`);
    });

    socket.on('end', () => {
        console.log('Client disconnected');
    });

    socket.on('error', (err) => {
        console.error(`Socket error: ${err.message}`);
    });

});

server.listen(port, host, () => {
    console.log(`Server listening on ${host}:${port}`);
});

server.on('error', (err) => {
    console.error(`Server error: ${err.message}`);
});
