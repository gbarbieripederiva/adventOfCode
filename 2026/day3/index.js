// Find problem at: https://adventofcode.com/2026/day/1

// Format of inputs is a grid of . and #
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

{
  const printMode = 0;
  let res1 = 0;

  for (let i = 0; i < lines.length - 1; i++) {
    for (let j = 0; j < lines[i].length - 1; j++) {
      if (lines[i][j] == "#") {
        for (let l = j + 1; l < lines[i].length; l++) {
          const side = l - j;
          const k = i + side;
          if (k < lines.length && lines[i][l] == "#") {
            if (lines[k][j] == "#" && lines[k][l] == "#") {
              res1 += 1;
            }
          }
        }
      }
    }
  }

  console.log("Result 1: ", res1);
}

{
  const printMode = 0;
  let res2 = 0;

  let validPoint = (p) =>
    p[0] >= 0 && p[1] >= 0 && p[0] < lines.length && p[1] < lines[0].length;

  for (let i = 0; i < lines.length - 1; i++) {
    for (let j = 0; j < lines[i].length - 1; j++) {
      if (lines[i][j] == "#") {
        printMode > 1 && console.log("i: ", i, ", j:", j);
        for (let si = 0; si < lines.length - i; si++) {
          for (let sj = 1; sj < lines[i].length - j; sj++) {
            printMode > 2 && console.log("si: ", si, ", sj:", sj);
            const p2 = [i + si, j + sj];
            const p3 = [p2[0] + sj, p2[1] - si];
            const p4 = [p3[0] - si, p3[1] - sj];

            if (!validPoint(p2) || lines[p2[0]][p2[1]] != "#") continue;
            if (!validPoint(p3) || lines[p3[0]][p3[1]] != "#") continue;
            if (!validPoint(p4) || lines[p4[0]][p4[1]] != "#") continue;

            res2 += 1;
          }
        }
      }
    }
  }

  console.log("Result 2: ", res2);
}
