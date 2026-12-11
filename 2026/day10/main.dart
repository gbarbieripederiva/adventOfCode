import 'dart:math';

import 'package:advent2026/basic_lib.dart';
import 'package:collection/collection.dart';

class Pos {
  final int x;
  final int y;

  Pos(this.x, this.y);

  Pos operator +(Pos other) => Pos(x + other.x, y + other.y);
  @override
  bool operator ==(Object other) =>
      other is Pos && x == other.x && y == other.y;

  @override
  int get hashCode => (x, y).hashCode;
}

class Base {
  List<List<String>> _grid;

  Base._(this._grid);

  factory parse(String gridRef) {
    final grid = gridRef
        .split("\n")
        .where((e) => e.isNotEmpty)
        .map((e) => e.split("").where((e) => e.isNotEmpty).toList())
        .toList();

    return Base._(grid);
  }

  String? operator [](dynamic pos) {
    final posChecked = switch (pos) {
      Pos pos => (pos.x, pos.y),
      (int x, int y) => (x, y),
      _ => (-1, -1),
    };
    if (posChecked.$1 < 0 ||
        posChecked.$1 >= _grid.length ||
        posChecked.$2 < 0 ||
        posChecked.$2 >= _grid[posChecked.$1].length) {
      return null;
    }
    return _grid[posChecked.$1][posChecked.$2];
  }

  void operator []=((int, int) pos, String value) {
    if (pos.$1 < 0 ||
        pos.$1 >= _grid.length ||
        pos.$2 < 0 ||
        pos.$2 >= _grid[pos.$1].length) {
      return;
    }
    _grid[pos.$1][pos.$2] = value;
  }

  int get width => _grid.length;
  int get height => _grid[0].length;

  int minInstructions() {
    final initialPositions = [];
    for (var i = 0; i < width; i++) {
      for (var j = 0; j < height; j++) {
        if (this[(i, j)] == "@") {
          initialPositions.add((i, j));
        }
      }
    }

    return initialPositions.fold(0, (p, e) => bfs(e) + p);
  }

  int bfs((int, int) initialPosition) {
    final stack = <({int x, int y, int s, List<({int x, int y})> p})>[
      (x: initialPosition.$1, y: initialPosition.$2, s: 0, p: []),
    ];
    while (stack.isNotEmpty) {
      final cur = stack.removeAt(0);
      for (var dir in [(1, 0), (0, 1), (-1, 0), (0, -1)]) {
        final pos = (
          x: cur.x + dir.$1,
          y: cur.y + dir.$2,
          s: cur.s + 1,
          p: [...cur.p, (x: cur.x, y: cur.y)],
        );
        if (this[(pos.x, pos.y)] == "." &&
            !pos.p.any((p) => p.x == pos.x && p.y == pos.y)) {
          stack.add(pos);
        } else if (this[(pos.x, pos.y)] == "S") {
          return pos.s;
        }
      }
    }
    throw Exception("Shelter not found");
  }

  int minBroadcastInstructions() {
    final initialPositions = [];
    for (var i = 0; i < width; i++) {
      for (var j = 0; j < height; j++) {
        if (this[(i, j)] == "@") {
          initialPositions.add((i, j));
        }
      }
    }

    final stack = [
      (
        c: initialPositions.map((v) => Pos(v.$1, v.$2)).toList(growable: false),
        pl: 0,
      ),
    ];

    final boardstates = <List<Pos>>[];
    while (stack.isNotEmpty) {
      final cur = stack.removeAt(0);
      if (boardstates.any((v) => !isNewState(cur.c, v))) {
        continue;
      }
      for (var dir in [Pos(-1, 0), Pos(0, 1), Pos(1, 0), Pos(0, -1)]) {
        var anyNew = false;
        final newc = cur.c
            .map((e) {
              final newPos = e + dir;
              if (this[newPos] == "#") {
                return e;
              } else {
                anyNew = true;
                return newPos;
              }
            })
            .toList(growable: false);
        if (!anyNew) {
          continue;
        }

        if (newc.every((e) => this[e] == "S")) {
          return cur.pl + 1;
        } else if (boardstates.every((v) => isNewState(newc, v))) {
          stack.add((c: newc, pl: cur.pl + 1));
          boardstates.add(cur.c);
        }
      }
    }
    throw Exception("Shelter together not found");
  }

  static bool isNewState(List<Pos> oldPos, List<Pos> newPos) {
    for (var i = 0; i < min(oldPos.length, newPos.length); i++) {
      if (oldPos[i] != newPos[i]) {
        return true;
      }
    }
    return false;
  }
}

class Problem {
  List<Base> bases;

  Problem._(this.bases);

  factory parse(String fileinfo) {
    final bases = <Base>[];
    var base = [];
    for (var l in fileinfo.split("\n")) {
      if (l.isEmpty) {
        bases.add(Base.parse(base.join("\n")));
        base = [];
      } else {
        base.add(l);
      }
    }
    if (base.isNotEmpty) {
      bases.add(Base.parse(base.join("\n")));
    }

    return Problem._(bases);
  }

  int solve1() => bases.fold(1, (p, e) => p * e.minInstructions());
  int solve2() => bases.foldIndexed(1, (i, p, e) {
    logger.info(2, "Solving $i...");
    return p * e.minBroadcastInstructions();
  });
}

final logger = Logger(
  bothLevel: LoggerLevel.answears,
  firstProblemLevel: LoggerLevel.answears,
  secondProblemLevel: LoggerLevel.answears,
);

void main(List<String> args) {
  final fileInfo = inputFile(args);
  final problem = Problem.parse(fileInfo);

  logger.answear(1, "Total 1: ${problem.solve1()}");

  logger.answear(2, "Total 2: ${problem.solve2()}");
}
