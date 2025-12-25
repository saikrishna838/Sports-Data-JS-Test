// Sports Data


// There is a sports competition in a school and each student is allowed to participate in only one sport.
// Given an array sportsData of arrays, the first item of each array consists of the name of the student and the second item consists of the sport in which the student has registered.
// Write a JS program to consolidate the data so that each student should participate in only one sport. If duplicate entries are found, consider the latest entry.
// Input
//    The input will be a single line containing an array sports Data
// Output
//    The output should be an object with student names as keys and the latest game they registered as its corresponding value

"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString
    .trim()
    .split("\n")
    .map((str) => str.trim());

  main();
});

function readLine() {
  return inputString[currentLine++];
}

function main() {
  let sportsData = JSON.parse(readLine().replace(/'/g, '"'));

  /* Please do not modify anything above this line */


  
  let studentSports = {};
  
  for (let [student, sport] of sportsData) {
      studentSports[student] = sport;
  }
  
  console.log(studentSports);
  
}
