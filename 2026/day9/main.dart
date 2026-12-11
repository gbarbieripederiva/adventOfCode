import 'package:advent2026/basic_lib.dart';

enum Axis { vertical, horizontal }

enum Direc { top, right, left, bot }

extension on String {
  int isConnectable(Axis dir, Direc from) => switch ((dir, from)) {
    (Axis.vertical, Direc.top || Direc.bot) when this == "." => 1,
    (Axis.horizontal, Direc.left || Direc.right) when this == "." => 1,
    (Axis.vertical, Direc.top) => ["|", "J", "L"].contains(this) ? 2 : 0,
    (Axis.vertical, Direc.bot) => ["|", "F", "7"].contains(this) ? 2 : 0,
    (Axis.horizontal, Direc.left) => ["-", "J", "7"].contains(this) ? 2 : 0,
    (Axis.horizontal, Direc.right) => ["-", "F", "L"].contains(this) ? 2 : 0,
    _ => 0,
  };
}

class Grid {
  List<List<String>> _grid;

  Grid._(this._grid);

  factory parse(String gridRef) {
    final grid = gridRef
        .split("\n")
        .where((e) => e.isNotEmpty)
        .map((e) => e.split("").where((e) => e.isNotEmpty).toList())
        .toList();

    return Grid._(grid);
  }

  String? operator []((int, int) pos) {
    if (pos.$1 < 0 ||
        pos.$1 >= _grid.length ||
        pos.$2 < 0 ||
        pos.$2 >= _grid[pos.$1].length) {
      return null;
    }
    return _grid[pos.$1][pos.$2];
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

  @override
  String toString() {
    return _grid.map((e) => e.join("")).join("\n").toString();
  }

  int solve() {
    var changed = 0;
    for (var i = 0; i < _grid.length; i++) {
      for (var j = 0; j < _grid.length; j++) {
        final cur = this[(i, j)];
        if (cur == ".") {
          // (up, right, bot, left)
          switch ((
            this[(i - 1, j)]?.isConnectable(Axis.vertical, Direc.bot) ?? 0,
            this[(i, j + 1)]?.isConnectable(Axis.horizontal, Direc.left) ?? 0,
            this[(i + 1, j)]?.isConnectable(Axis.vertical, Direc.top) ?? 0,
            this[(i, j - 1)]?.isConnectable(Axis.horizontal, Direc.right) ?? 0,
          )) {
            case (0, 0, >= 1, >= 1) || (_, _, 2, 2):
              this[(i, j)] = "7";
              break;
            case (>= 1, 0, 0, >= 1) || (2, _, _, 2):
              this[(i, j)] = "J";
              break;
            case (>= 1, >= 1, 0, 0) || (2, 2, _, _):
              this[(i, j)] = "L";
              break;
            case (0, >= 1, >= 1, 0) || (_, 2, 2, _):
              this[(i, j)] = "F";
              break;
            case (>= 1, 0, >= 1, 0) || (2, _, 2, _):
              this[(i, j)] = "|";
              break;
            case (0, >= 1, 0, >= 1) || (_, 2, _, 2):
              this[(i, j)] = "-";
              break;
            default:
              break;
          }
          if (cur != this[(i, j)]) {
            changed++;
          }
        }
      }
    }
    return changed;
  }

  int solveMore() {
    var changed = 0;
    for (var i = 0; i < _grid.length; i++) {
      for (var j = 0; j < _grid.length; j++) {
        final cur = this[(i, j)];
        if (cur == ".") {
          // (up, right, bot, left)
          switch ((
            this[(i - 1, j)]?.isConnectable(Axis.vertical, Direc.bot) ?? 0,
            this[(i, j + 1)]?.isConnectable(Axis.horizontal, Direc.left) ?? 0,
            this[(i + 1, j)]?.isConnectable(Axis.vertical, Direc.top) ?? 0,
            this[(i, j - 1)]?.isConnectable(Axis.horizontal, Direc.right) ?? 0,
          )) {
            case (0, 0, >= 1, >= 1) || (_, _, 2, 2):
              this[(i, j)] = "7";
              break;
            case (>= 1, 0, 0, >= 1) || (2, _, _, 2):
              this[(i, j)] = "J";
              break;
            case (>= 1, >= 1, 0, 0) || (2, 2, _, _):
              this[(i, j)] = "L";
              break;
            case (0, >= 1, >= 1, 0) || (_, 2, 2, _):
              this[(i, j)] = "F";
              break;
            case (>= 1, 0, >= 1, 0) || (2, _, 2, _):
              this[(i, j)] = "|";
              break;
            case (0, >= 1, 0, >= 1) || (_, 2, _, 2):
              this[(i, j)] = "-";
              break;
            default:
              break;
          }
          if (cur != this[(i, j)]) {
            changed++;
          }
        }
      }
    }
    return changed;
  }

  int calculateTime() {
    var total = 0;
    for (var i = 0; i < _grid.length; i++) {
      for (var j = 0; j < _grid[0].length; j++) {
        total +=
            ((i + 1) + j * 1000) *
            (switch (this[(i, j)]) {
              '|' => 2,
              '-' => 3,
              'F' => 5,
              '7' => 7,
              'L' => 11,
              'J' => 13,
              _ => 0,
            });
      }
    }
    return total;
  }
}

final logger = Logger(
  bothLevel: LoggerLevel.answears,
  firstProblemLevel: LoggerLevel.answears,
  secondProblemLevel: LoggerLevel.answears,
);

void main(List<String> args) {
  final fileInfo = inputFile(args);
  final grid = Grid.parse(fileInfo);

  var changed = 1;
  while (changed > 0) {
    changed = grid.solve();
  }

  logger.info(1, grid.toString());
  logger.answear(1, "Total 1: ${grid.calculateTime()}");

  changed = 1;
  while (changed > 0) {
    changed = grid.solve();
  }

  logger.answear(2, "Total 2: ${grid.calculateTime()}");
}
