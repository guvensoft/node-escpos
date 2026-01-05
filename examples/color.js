'use strict';
const escpos = require('../');

const host = process.env.ESCPOS_HOST || '127.0.0.1';
const port = Number(process.env.ESCPOS_PORT || 9100);
const device  = new escpos.Network(host, port);
const printer = new escpos.Printer(device);

device.open(function(err){

  printer
  .hardware('init')
  .font('a')
  .align('ct')
  .style('bu')
  .size(1, 1)
  .text('The quick brown fox jumps over the lazy dog')
  .color(1)
  .text('This line should be red')
  .color(0)
  .text('This line should be back to black')
  .color(1)
  .text('This line should be red')
  .close()
});
