// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

function findHackedNames(arr) {
  let hackedNames = [];

  for (const student of arr) {
    let gradeScore = 0;

    for (const grade of student[2]) {
      if (grade === 'A') {
        gradeScore += 30;
      } else if (grade === 'B') {
        gradeScore += 20;
      } else if (grade === 'C') {
        gradeScore += 10;
      } else if (grade === 'D') {
        gradeScore += 5;
      }
    }

    if (
      student[2].length >= 5 &&
      student[2].every((grade) => ['A', 'B'].includes(grade))
    ) {
      gradeScore += 20;
    }

    gradeScore = Math.min(gradeScore, 200);

    if (student[1] !== gradeScore) {
      hackedNames.push(student[0]);
    }
  }

  return hackedNames;
}

var array = [
  ['name1', 445, ['B', 'A', 'A', 'C', 'A', 'A']],
  // name1 total point is over 200 => hacked
  ['name2', 110, ['B', 'A', 'A', 'A']],
  // name2 point is right
  ['name3', 200, ['B', 'A', 'A', 'C']],
  // name3 point is 200 but real point is 90 => hacked
  ['name4', 200, ['A', 'A', 'A', 'A', 'A', 'A', 'A']],
  // name4 point is right
];

console.log(findHackedNames(array)); // should return ["name1", "name3"]
