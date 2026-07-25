// 1
let strin = "123";
console.log(Number(strin) + 7);

// 2

function checkValid(val) {
  if (!val) return "Invalid";
  return "Valid";
}
console.log(checkValid(1));




// 3
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  console.log(i);
}



// 4
let array =[1 ,2,3,4,5,6,7,8,9 ]
let evenarr = array.filter(num => num %2 == 0)
console.log(evenarr);


// 5

let a = [1,2,3], b = [4,5,6];
let merged = [...a, ...b];
console.log(merged);

// 6
function getDay(num) {
  switch(num) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid day";
  }
}
console.log(getDay(3));
// 7

let words = ["a","ab","abc"];
let lengths = words.map(w => w.length); 
console.log(lengths);

// 8
function checkDivisible(n) {
  if (n % 3 === 0 && n % 5 === 0) return "Divisible by both";
  if (n % 3 === 0) return "Divisible by 3";
  if (n % 5 === 0) return "Divisible by 5";
  return "Not divisible";
}
console.log(checkDivisible(15));
// 9
const square = n => n * n;
console.log(square(5));

// 10
function describePerson({name, age}) {
  return `${name} is ${age} years old`;
}


console.log(describePerson({ name: "shahd", age: 20 }));

// 11
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3));

// 12
function delayedSuccess() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Success"), 3000);
  });
}

delayedSuccess().then(console.log);

// 13
function findMax(arr) {
  return Math.max(...arr);
}
console.log(findMax([1, 5, 3]));

// 14
function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys({ name: "shahd", age: 20 }));

// 15
function splitWords(str) {
  return str.split(" ");
}
console.log(splitWords("Hello World"));

// pt2



// 1. What is the difference between forEach and for...of? When would you use each?

// forEach is a method that works only with arrays. It runs a function for every element in the array, but you can't use break or continue with it

// for...of is a loop that can be used with arrays, strings, and other iterable objects. It gives you more control because you can use break and continue

// I use forEach when I just want to do something with every item in an array. I use for...of when I need to stop the loop early or skip some elements



const arr = [1, 2, 3];

arr.forEach(num => console.log(num));

for (const num of arr) {
  console.log(num);
}

// 2
// Hoisting means JavaScript moves declarations to the top of the scope before running the code.
// Functions can be called before they are declared.
// Variables declared with var are hoisted too, but their value is undefined until the assignment line.

console.log(x); // undefined
var x = 5;
// TDZ (Temporal Dead Zone) is the time before a let or const variable is initialized.
// If you try to use it before its declaration, JavaScript gives a ReferenceError.

// console.log(y); // ReferenceError
// let y = 10;

// 3
// == compares values after type conversion.
// === compares both value and data type without type conversion.
// I prefer using === because it avoids unexpected results.

// 4
// try...catch is used to handle errors without stopping the whole program.
// In async operations, if an error happens while using async/await,
// the catch block handles the error.

async function getData() {
  try {
    let res = await fetch("some-url");
    let data = await res.json();
    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}


// 5
// Type Conversion is when I convert the data type myself.
Number("123"); // 123
String(123);   // "123"

// Type Coercion is when JavaScript converts the data type automatically.
"5" + 1; // "51"
"5" - 1; // 4