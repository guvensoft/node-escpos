const escpos = require('..');

const host = process.env.ESCPOS_HOST || '127.0.0.1';
const port = Number(process.env.ESCPOS_PORT || 9100);
const device = new escpos.Network(host, port);
const printer = escpos.Printer2(new escpos.Printer(device));

device.open(async (err) => {
  if (err) throw err;
  await printer.text('hello');
  await printer.cut();
  await printer.close();

  console.log('print job done');
});
