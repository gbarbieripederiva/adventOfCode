// Find problem at: https://adventofcode.com/2026/day/1

// Format of inputs is a newline separated number list
// Solution tested with node v22.9.0

const { debug } = require("console");
const fs = require("fs");
const path = require("path");
const { argv } = require("process");

const filepath = argv.length > 2 ? argv[2] : null;
const fileInfo = fs
  .readFileSync(filepath != null ? filepath : path.join(__dirname, "input.txt"))
  .toString();
// console.log("fileInfo: ", fileInfo);

const lines = fileInfo.split("\n")
              .map((i) => parseInt(i))
              .filter((v) => v == 0 || v);
let res = 1;
const keeper = {};

for (const l of lines) {
  if(l in keeper) {
    keeper[l] += 1;
  } else {
    keeper[l] = 1;
  }
}

// console.log(keeper)
let tops = [];
for (let i = 0; i < 3; i++) {
  for (const n in keeper) {
    if (!tops.includes(n)) {
      tops.push(n);
      break;
    }
  }
  for (const n in keeper) {
    if(!tops.includes(n)) {
      if (keeper[tops[i]] < keeper[n] ) {
        tops[i] = n;
      }
    }
  }
}

// console.log(tops)

for (const t of tops) {
  res = res * t;
}

console.log("result 1: ", res);

let res2 = 1;
// console.log(keeper)
let bots = [];
for (let i = 0; i < 3; i++) {
  for (const n in keeper) {
    if (!bots.includes(n)) {
      bots.push(n);
      break;
    }
  }
  for (const n in keeper) {
    if(!bots.includes(n)) {
      if (keeper[bots[i]] > keeper[n] ) {
        bots[i] = n;
      }
    }
  }
}

// console.log(bots)

for (const b of bots) {
  res2 = res2 * b;
}
console.log("result 2: ", res2);
