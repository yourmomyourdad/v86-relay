const WebSocket = require('ws');
const net = require('net');
const wss = new WebSocket.Server({ port: process.env.PORT || 8080 });
wss.on('connection', function(ws) {
    console.log('v86 connected!');
    ws.binaryType = 'arraybuffer';
    ws.on('message', function(data) {
        wss.clients.forEach(client => {
            if (client !== ws && client.readyState === 1) {
                client.send(data);
            }
        });
    });
    ws.on('close', () => console.log('disconnected'));
});
