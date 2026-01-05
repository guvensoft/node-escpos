const escpos = require('..');

const host = process.env.ESCPOS_HOST || '127.0.0.1';
const port = Number(process.env.ESCPOS_PORT || 9100);
const device = new escpos.Network(host, port);
const server = new escpos.Server(device);

device.open(() => {
  server.listen(6000, err => {
    console.log('Your printer is running at', server.address().port);
  });
});
