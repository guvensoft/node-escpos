'use strict';
const escpos = require('../');

const host = process.env.ESCPOS_HOST || '127.0.0.1';
const port = Number(process.env.ESCPOS_PORT || 9100);
const device  = new escpos.Network(host, port);
const printer = new escpos.Printer(device);

device.open(function(err){

  printer
  .model('qsprinter')
  .font('a')
  .align('ct')
  .style('bu')
  .size(1, 1)
  .encode('tis620')
  .text('The quick brown fox jumps over the lazy dog')
  .text('สวัสดีภาษาไทย')
  .close();
  // .text('敏捷的棕色狐狸跳过懒狗')
  // .barcode('1234567', 'EAN8')
  // .qrcode('https://github.com/song940/node-escpos')
  // .cut()
  // .close();

});
