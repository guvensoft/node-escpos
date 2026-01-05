'use strict';
const escpos = require('../');

const host = process.env.ESCPOS_HOST || '127.0.0.1';
const port = Number(process.env.ESCPOS_PORT || 9100);
const device  = new escpos.Network(host, port);

const printer = new escpos.Printer(device);

device.open(function() {
  printer
  .model('qsprinter')
  .font('a')
  .align('ct')
  .size(1, 1)
  .encode('utf8')
  .text('QR code example')
  // .qrcodeqs('http://agriex.market')
  .qrcode('ทดสอบ')
  // .barcode('123456789012', 'EAN13') // code length 12
  // .barcode('109876543210') // default type 'EAN13'
  // .barcode('7654321', 'EAN8') // The EAN parity bit is automatically added.
  .close();
});
