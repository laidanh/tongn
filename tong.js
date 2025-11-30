const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Nhap n: ", (input) => {
  let n = Number(input);
  let Sn = 20 * (2 ** n - 1);
  console.log(`S${n} = ${Sn}`);
  rl.close();
});
