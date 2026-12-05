// Find problem at: https://adventofcode.com/2026/day/1

// Format of inputs is a list (\n separated) of string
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

printMode > 1 && console.log("fileInfo: ", fileInfo);

const lines = fileInfo.split(" ").filter((v) => v.length > 0);
printMode && console.log("lines: ", lines);

{
  const printMode = 0;
  let res1 = 0;

  function parseButtons(b) {
    let bAux = b.match(/[0-9]+/);
    let bVal = bAux == null || bAux[0] == null ? 0 : parseInt(bAux[0]);
    let func = null;
    if (b == "[bksp]") {
      func = (v) => {
        let v2 = v.toString();
        return v2.length < 2
          ? 0
          : parseInt(v2.slice(0, v2.length > 0 ? v2.length - 1 : 0));
      };
    } else if (b == "[oct]") {
      func = (v) => parseInt(v.toString(8));
    } else if (b[1] == "*") {
      func = (v) => v * bVal;
    } else if (b[1] == "/") {
      func = (v) => Math.floor(v / bVal);
    } else if (/->/.test(b)) {
      let b2 = b.match(/[0-9]+/g);
      let b2Val = b2 == null || b2[1] == null ? 0 : parseInt(b2[1]);
      func = (v) => parseInt(v.toString().replaceAll(`${bVal}`, `${b2Val}`));
    } else {
      func = (v) => (v == 0 ? bVal : parseInt(v.toString() + bVal.toString()));
    }
    return [b, func];
  }

  const buttons = lines.map(parseButtons);

  const numbs = new Set();
  numbs.add(0);
  for (const b1 of buttons) {
    numbs.add(b1[1](0));
    printMode == 1 && console.log(`${b1[0]}`, b1[1](0));
    for (const b2 of buttons) {
      numbs.add(b2[1](b1[1](0)));
      printMode == 1 && console.log(`${b2[0]}(${b1[0]})`, b2[1](b1[1](0)));
      for (const b3 of buttons) {
        numbs.add(b3[1](b2[1](b1[1](0))));
        printMode == 1 &&
          console.log(`${b3[0]}(${b2[0]}(${b1[0]}))`, b3[1](b2[1](b1[1](0))));
      }
    }
  }

  printMode == 1 && console.log("Numbs:", numbs);

  res1 = [...numbs].reduce((v, p) => v + p);

  console.log("Result 1: ", res1);
}

{
  const printMode = 0;
  let res2 = 0;

  function parseButtons(b) {
    let bAux = b.match(/[0-9]+/);
    let bVal = bAux == null || bAux[0] == null ? 0 : parseInt(bAux[0]);
    let func = null;
    if (b == "[bksp]") {
      func = (v) => {
        let v2 = v.toString();
        return v2.length < 2
          ? 0
          : parseInt(v2.slice(0, v2.length > 0 ? v2.length - 1 : 0));
      };
    } else if (b == "[oct]") {
      func = (v) => parseInt(v.toString(8));
    } else if (b[1] == "*") {
      func = (v) => v * bVal;
    } else if (b[1] == "/") {
      func = (v) => Math.floor(v / bVal);
    } else if (/->/.test(b)) {
      let b2 = b.match(/[0-9]+/g);
      let b2Val = b2 == null || b2[1] == null ? 0 : parseInt(b2[1]);
      func = (v) => parseInt(v.toString().replaceAll(`${bVal}`, `${b2Val}`));
    } else {
      func = (v) => (v == 0 ? bVal : parseInt(v.toString() + bVal.toString()));
    }
    return [b, func];
  }

  const buttons = lines.map(parseButtons);

  const numbs = new Set();
  numbs.add(0);
  let newNumbs = [0];
  let newNumbsAdded = 1;
  while(newNumbsAdded > 0) {
    oldNumbs = newNumbs;
    newNumbs = [];
    for (const b of buttons) {
      let newBs = oldNumbs.map(b[1]);
      newNumbs.push(...newBs);
    }

    newNumbs = [...(new Set(newNumbs.filter(v => v.toString().length <= 4)))];
    let prevNumbsLen = numbs.size;
    newNumbs.forEach(v => numbs.add(v));
    newNumbsAdded = numbs.size - prevNumbsLen;
  }
  res2 = [...numbs].reduce((v,p) => v + p);

  printMode == 1 && console.log("Numbs:", numbs);

  console.log("Result 2: ", res2);
}
