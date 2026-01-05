const tcp = require('net');

class Server extends tcp.Server {
  constructor(device){
    super();
    this.device = device;
    this.on('connection', this.request);
  }
  request(client){
    client.on('data', (chunk) => {
      this.device.write(chunk);
    });
  }
}

module.exports = Server;
