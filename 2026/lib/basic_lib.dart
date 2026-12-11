import 'dart:io';

import 'package:path/path.dart';

String inputFile(List<String> args) {
  final filepath = args.isNotEmpty
      ? args[0]
      : join(dirname(Platform.script.path), "input.txt");
  final fileInfo = File(filepath);

  final filecontent = fileInfo.readAsStringSync();

  return filecontent;
}

enum LoggerLevel {
  answears(0),
  info(1),
  details(2);

  final int level;

  LoggerLevel(this.level);
}

class Logger {
  final LoggerLevel bothLevel;
  final LoggerLevel firstProblemLevel;
  final LoggerLevel secondProblemLevel;

  Logger({
    this.bothLevel = LoggerLevel.answears,
    this.firstProblemLevel = LoggerLevel.answears,
    this.secondProblemLevel = LoggerLevel.answears,
  });

  void answear(int excercise, String answear) => print(answear);
  void info(int excercise, String info) {
    switch (excercise) {
      case 0 when bothLevel.level >= LoggerLevel.info.level:
      case 1 when firstProblemLevel.level >= LoggerLevel.info.level:
      case 2 when secondProblemLevel.level >= LoggerLevel.info.level:
        print(info);
        break;
    }
  }

  void details(int excercise, String details) {
    switch (excercise) {
      case 0 when bothLevel.level >= LoggerLevel.details.level:
      case 1 when firstProblemLevel.level >= LoggerLevel.details.level:
      case 2 when secondProblemLevel.level >= LoggerLevel.details.level:
        print(details);
        break;
    }
  }
}
