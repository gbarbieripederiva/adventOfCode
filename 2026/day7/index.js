// Find problem at: https://adventofcode.com/2026/day/1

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

const lines = fileInfo.split("\n");

const instructions = lines
  .map((v) => {
    const split = v.split(" ");
    const id = split[0];
    const num =
      split[2] == "at"
        ? split[3].split(",").map((v2) => parseInt(v2))
        : split[2] == "between"
          ? null
          : split[2].split(",").map((v2) => parseInt(v2));
    const op =
      split[2] == "at"
        ? () => num
        : split[2] == "between"
          ? (p1, p2) => [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2]
          : (p) => [p[0] + num[0], p[1] + num[1]];
    const needs =
      split[2] == "at"
        ? []
        : split[2] == "between"
          ? [split[3], split[5]]
          : [split[4]];

    let additionals = [];
    if (split[2] == "between") {
      const newOp = (p1, p2) => [2 * p1[0] - p2[0], 2 * p1[1] - p2[1]];
      additionals = [
        {
          needs: [id, needs[1]],
          id: needs[0],
          op: newOp,
        },
        {
          needs: [id, needs[0]],
          id: needs[1],
          op: newOp,
        },
      ];
    } else if (split[2] != "at") {
      additionals = [
        {
          needs: [id],
          id: needs[0],
          op: (p) => [p[0] + num[0], p[1] + num[1]],
        },
      ];
    }
    let res = {
      id: id,
      op: op,
      needs: needs,
      additionals: additionals,
    };
    if (needs.length == 0) {
      res.result = op();
    }

    return res;
  })
  .reduce((acc, cur) => {
    [cur, ...cur.additionals].forEach((cur) => {
      if (cur.id in acc) {
        let backups = [...(acc[cur.id].backups ?? []), cur];
        acc[cur.id] = {
          ...acc[cur.id],
          backups: backups,
        };
      } else {
        acc[cur.id] = cur;
      }
    });
    return acc;
  }, {});
printMode && console.log("lines: ", lines);

{
  const printMode = 1;
  let res1 = 0;

  let unfinished = (v) => !v.result;

  let solve = (id) => {
    let ins = instructions[id];
    if (!ins) return null;

    if (unfinished(ins) && !ins.solving && ins.result != 1) {
      ins.solving = true;
      let needs = ins.needs.map((v) => solve(v));
      if (needs.some((v) => v == null)) {
        if (ins.backups) {
          for (const b of ins.backups) {
            let needs = b.needs.map((v) => solve(v));
            if (!needs.some((v) => v == null)) {
              ins.result = b.op(...needs);
              break;
            }
          }
        }
      } else {
        ins.result = ins.op(...needs);
      }
      ins.solving = false;
      if (!ins.result) {
        console.dir(ins, { depth: 10 });
        ins.result = 1;
      }
    }

    return ins.result == 1 ? null : ins.result;
  };

  res1 = solve("SHOVEL");

  console.log("Result 1: ", res1);

  let res2 = solve("X");

  console.log("Result 2: ", res2);
}
