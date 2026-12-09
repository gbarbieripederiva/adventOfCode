// Find problem at: https://adventofcode.com/2026/day/1

// Solution tested with node v22.9.0

const { debug } = require("console");
const fs = require("fs");
const path = require("path");
const { argv } = require("process");

const printMode = 1;
const filepath = argv.length > 2 ? argv[2] : null;
const fileInfo = fs
  .readFileSync(filepath != null ? filepath : path.join(__dirname, "input.txt"))
  .toString();

printMode > 1 && console.log("fileInfo: ", fileInfo);

const lines = fileInfo.split("\n");
const seed = lines[0].split(" ")[1];
const passwordStart = parseInt(lines[1].split(" ")[2]);
const passwordLength = parseInt(lines[2].split(" ")[2]);

printMode && console.log("lines: ", lines);

{
  const printMode = 0;
  let res1 = "";
  let pass = seed;

  let n = 1;
  printMode &&
    console.log({
      seed: seed,
      passwordLength: passwordLength,
      passwordStart: passwordStart,
    });
  while (pass.length < passwordLength + passwordStart) {
    pass += pass
      .substring(n - 1, n - 1 + n)
      .split("")
      .reverse()
      .join("");
    printMode > 1 && console.log("pass: ", pass);
    n++;
  }
  res1 = pass.substring(passwordStart - 1, passwordStart - 1 + passwordLength);
  console.log("Result 1: ", res1);
}

{
  const printMode = 1;
  let res2 = "";
  let passStart = passwordStart; // + 100000000000000;
  const params = { s: seed, ps: passStart - 1, pl: passwordLength };

  let whatN = (i) =>
    i < params.s.length
      ? 0
      : Math.floor((Math.sqrt(1 + (i - params.s.length) * 8) - 1) / 2) + 1;
  let solve = (from, to) => {
    let fromToText = "";
    if (params.s.length > to) {
      fromToText = params.s.substring(from, to);
    } else {
      let fromN = whatN(from);
      let toN = whatN(to);
      let fromToDistance = toN - fromN;

      // if (fromToDistance > 1) {
      for (let i = 0; i <= fromToDistance; i++) {
        let nSearching = fromN + i;
        fromToText += solve(nSearching - 1, nSearching + nSearching).split("").reverse().join("");
      }
      // }
    }

    return fromToText.split("").reverse().join("");
  };

  res2 = solve(params.ps, params.ps + params.pl);

  console.log("Result 2: ", res2);
}
