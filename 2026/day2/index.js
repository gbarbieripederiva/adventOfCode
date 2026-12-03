// Find problem at: https://adventofcode.com/2026/day/1

// Format of inputs is a line of letters
// Solution tested with node v22.9.0

const { debug } = require("console");
const fs = require("fs");
const path = require("path");
const { argv } = require("process");

const printMode = 0;
const filepath = argv.length > 2 ? argv[2] : null;
const fileInfo = fs
  .readFileSync(filepath != null ? filepath : path.join(__dirname, "input.txt"))
  .toString();
printMode && console.log("fileInfo: ", fileInfo);

const lines = fileInfo.split("");
const pattern = "roygbv".split("");
const pLength = 6;

// Part 1
{
  const printMode = 0;

  let res1 = 0;
  let prev = 0;
  for (const n of lines) {
    printMode && console.log("N: ", n);
    for (let i = 1; i <= pLength; i++) {
      const n2 = pattern[(prev + i) % pLength];
      printMode > 1 && console.log(`prev: ${prev}-${pattern[prev]}, i: ${i}-${n2}-${prev+i}`)
      if (n2 == n) {
        res1 += i;
        prev = ((prev + i) % pLength);
        printMode && console.log(`N2: ${n2}, i: ${i}, Res1: ${res1}, prev: ${prev}`)
        break;
      }
    }
  }
  console.log("result 1: ", res1);
}

// Part 2
{
  const printMode = 0;
  let res2 = 0;

  const letterCount = {};
  let letters = 0;
  for (const n of lines) {
    if (!(n in letterCount)) {
      letterCount[n] = 1;
      letters += 1;
    } else {
      letterCount[n] += 1;
    }
  }
  if ('\n' in letterCount) {
    delete letterCount['\n'];
    letters -= 1;
  }
  printMode && console.log(letterCount);

  function calculateDist(pos1, n2) {
    for (let i = 1; i <= pLength; i++) {
      if(pattern[(pos1 + i) % pLength] == n2) {
        return i;
      }
    }
  }


  let cur = 0;
  while(letters > 0) {
    printMode > 1 && console.log(letterCount, ",", res2)
    const n = pattern[cur];
    if(n in letterCount) {
      res2 += 6 * letterCount[n];
      delete letterCount[n];
      letters -= 1;
    } else {
      let next = null, nextDist = 0;
      for (const n2 in letterCount) {
        const dist = calculateDist(cur, n2);
        if(next == null) {
          next = n2;
          nextDist = dist;
        } else if(dist > nextDist){
          next = n2;
          nextDist = dist;
        }
      }
      if(next != null) {
        cur = (cur + nextDist) % pLength;
        res2 += nextDist;
        letterCount[next] -= 1;
      }
    }
  }

  console.log("Result 2: ", res2);
}

