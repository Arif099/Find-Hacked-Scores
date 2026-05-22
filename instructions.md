Title: Find Hacked Scores

Objective:
In this coding exercise, you will create a JavaScript function that takes a nested array of students' information, including their names, total scores, and individual grades. The function should return an array of the hacked students' names based on the given grading rules.

The scores for each grade is:

A: 30 points

B: 20 points

C: 10 points

D: 5 points

Everything else: 0 points

If there are 5 or more courses and all courses has a grade of B or above, additional 20 points are awarded. After all the calculations, the total score should be capped at 200 points.

Example:

```js
var array = [
  ["name1", 445, ["B", "A", "A", "C", "A", "A"]],  
  // name1 total point is over 200 => hacked
  ["name2", 110, ["B", "A", "A", "A"]],  
  // name2 point is right
  ["name3", 200, ["B", "A", "A", "C"]],
  // name3 point is 200 but real point is 90 => hacked
  ["name4", 200, ["A", "A", "A", "A", "A", "A", "A"]]
  // name4 point is right
];

findHackedNames(array); // should return ["name1", "name3"]
```

