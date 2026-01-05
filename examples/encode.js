const escpos = require('../');

const host = process.env.ESCPOS_HOST || '127.0.0.1';
const port = Number(process.env.ESCPOS_PORT || 9100);
const device  = new escpos.Network(host, port);
const printer = new escpos.Printer(device);

device.open(function(err){

  printer
  .font('a')
  .align('ct')
  .size(1, 1)
  .text('敏捷的棕色狐狸跳过懒狗') // default encoding set is GB18030
  .encode('EUC-KR') // set encode globally
  .text('동해물과 백두산이 마르고 닳도록')
  .text('こんにちは', 'EUC-JP') // set encode functional
  .cut();
});
