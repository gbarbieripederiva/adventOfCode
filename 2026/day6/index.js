// Find problem at: https://adventofcode.com/2026/day/6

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

const lines = fileInfo.split("\n").reduce((acc, cur) => {
  const split = cur.split("-");
  const id = split[0];
  const others = split[1].split(",").filter((v) => v.length > 0);

  if (id in acc) {
    acc[id] = [...new Set([...others, ...acc[id]])];
  } else {
    acc[id] = others;
  }

  for (const o of others) {
    if (o in acc) {
      acc[o] = [...new Set([...acc[o], id])];
    } else {
      acc[o] = [id];
    }
  }
  return acc;
}, {});
printMode && console.log("lines: ", lines);

{
  const printMode = 0;
  let res1 = 0;

  let corners = [];
  for (const id in lines) {
    if (lines[id].length == 2) {
      corners.push(id);
    }
  }

  let firstPath = [corners[0]];
  {
    let found = false;
    while (!found) {
      let next = firstPath[firstPath.length - 1];
      for (const n of lines[next]) {
        if (firstPath.includes(n)) continue;
        if (lines[n].length == 2) {
          firstPath.push(n);
          found = true;
          break;
        } else if (lines[n].length == 3) {
          firstPath.push(n);
          break;
        }
      }
    }
  }

  let inOtherSide = false;
  let prevLine = firstPath;
  let nextLine = prevLine.map((v) =>
    lines[v].length == 2
      ? lines[v][lines[v].findIndex((v2) => !prevLine.includes(v2))]
      : lines[v][lines[v].findIndex((v2) => lines[v2].length > 3)],
  );
  let middleLine = [prevLine[Math.floor(prevLine.length / 2)]];
  while (nextLine.some((v) => lines[v].length > 3)) {
    let dprevLine = prevLine;
    prevLine = nextLine;
    nextLine = prevLine.map((v) => {
      for (const l of lines[v]) {
        if (dprevLine.includes(l)) continue;
        if (prevLine.includes(l)) continue;
        return l;
      }
    });
    middleLine.push(prevLine[Math.floor(prevLine.length / 2)]);
  }
  middleLine.push(nextLine[Math.floor(nextLine.length / 2)]);

  res1 = middleLine[Math.floor(middleLine.length / 2)];

  console.log("Result 1: ", res1);
}

{
  const printMode = 0;
  let res2 = 0;

  let corners = [];
  for (const id in lines) {
    if (lines[id].length == 2) {
      corners.push(id);
    }
  }

  let firstPath = [corners[0]];
  {
    let found = false;
    while (!found) {
      let next = firstPath[firstPath.length - 1];
      for (const n of lines[next]) {
        if (firstPath.includes(n)) continue;
        if (lines[n].length == 2) {
          firstPath.push(n);
          found = true;
          break;
        } else if (lines[n].length == 3) {
          firstPath.push(n);
          break;
        }
      }
    }
  }

  let coordinated = {};
  let coordinate = (line, lineNo) => {
    line.forEach((v, i) => (coordinated[v] = [line.length - i - 1, lineNo]));
  };

  let inOtherSide = false;
  let prevLine = firstPath;
  let nextLine = prevLine.map((v) =>
    lines[v].length == 2
      ? lines[v][lines[v].findIndex((v2) => !prevLine.includes(v2))]
      : lines[v][lines[v].findIndex((v2) => lines[v2].length > 3)],
  );
  let lineNo = 0;
  coordinate(prevLine, lineNo);
  lineNo++;
  while (nextLine.some((v) => lines[v].length > 3)) {
    let dprevLine = prevLine;
    prevLine = nextLine;
    nextLine = prevLine.map((v) => {
      for (const l of lines[v]) {
        if (dprevLine.includes(l)) continue;
        if (prevLine.includes(l)) continue;
        return l;
      }
    });
    coordinate(prevLine, lineNo);
    lineNo++;
  }
  coordinate(nextLine, lineNo);
  lineNo++;

  // const objectives = [[47, 30], [29, 59], [56, 35], "2026"];
  const objectives = [[11, 20], [10, 22], [12, 22], "7"];

  let move = [
    objectives[0][0] - coordinated["1"][0],
    objectives[0][1] - coordinated["1"][1],
  ];
  for (const id in coordinated) {
    coordinated[id][0] += move[0];
    coordinated[id][1] += move[1];
  }

  move = [0 - coordinated["1"][0], 0 - coordinated["1"][1]];
  for (const id in coordinated) {
    coordinated[id][0] += move[0];
    coordinated[id][1] += move[1];
  }

  let theta =
    Math.atan2(
      objectives[1][1] - objectives[0][1],
      objectives[1][0] - objectives[0][0],
    ) -
    Math.atan2(
      coordinated["2"][1] - coordinated["1"][1],
      coordinated["2"][0] - coordinated["1"][0],
    );

  let ts = Math.sin(theta);
  let tc = Math.cos(theta);

  for (const id in coordinated) {
    let [x, y] = coordinated[id];
    coordinated[id][0] = tc * x - ts * y;
    coordinated[id][1] = ts * x + tc * y;
  }

  if (
    objectives[2][0] - objectives[0][0] != coordinated["3"][0] &&
    objectives[2][1] - objectives[0][1] != coordinated["3"][1]
  ) {
    let [ix, iy] = [
      objectives[1][0] - objectives[0][0],
      objectives[1][1] - objectives[0][1],
    ];
    for (const id in coordinated) {
      let [x, y] = coordinated[id];
      coordinated[id][0] = x * (iy ** 2 - ix ** 2) + y * (2 * ix * iy);
      coordinated[id][1] = y * (ix ** 2 - iy ** 2) + y * (2 * ix * iy);
    }
  }

  for (const id in coordinated) {
    coordinated[id][0] -= move[0];
    coordinated[id][1] -= move[1];
  }

  printMode > 1 && console.log(coordinated);

  res2 = coordinated[objectives[3]];

  console.log("Result 2: ", res2);
}
