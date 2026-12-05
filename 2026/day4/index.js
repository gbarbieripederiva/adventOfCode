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

const lines = fileInfo
  .split("\n")
  .map((v) => v.split("").filter((v) => v.length > 0))
  .filter((v) => v.length > 0);
printMode && console.log("lines: ", lines);

function minSeq(barcode, initialLength, printMode) {
  let seq = [];
  let found = true;
  for (let len = initialLength; len <= barcode.length; len++) {
    seq = Array.from({ length: len }, (_, __) => "?");

    found = true;
    for (let i = 0; i < barcode.length; i++) {
      const next = barcode[i];
      const nextSeq = seq[i % seq.length]

      printMode > 2 && console.log(`${i}-${seq.length}:${next} - ${nextSeq}`, "Seq:", seq)
      if(next == "?") continue;
      else if (nextSeq == "?") {
        seq[i % seq.length] = next;
      } else if (nextSeq != next) {
          found = false;
          break;
      }
    }

    if (found) {
      break;
    }
  }

  return found ? seq : barcode;
}

let carryLength = 1;
{
  const printMode = 0;
  let res1 = 0;

  for (const barcode of lines) {
    printMode > 1 && console.log("barcode:", barcode)

    let seq = minSeq(barcode, 1, printMode);
    // for solution 2
    if(seq > carryLength) carryLength = seq;
    res1 += seq.length;
    printMode > 1 && console.log("seq:", seq)
  }

  console.log("Result 1: ", res1);
}

{
  const printMode = 0;
  let res2 = 0;

  let seq = minSeq(lines.flat(), 1, printMode);
  
  printMode == 1 && console.log(lines.flat());
  printMode == 1 && console.log(seq);

  res2 = seq.length;

  console.log("Result 2: ", res2);
}
