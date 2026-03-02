// A. Part1
// Q1:
let x = "123";
let output = Number(x) + 7;
console.log(output); 
// Q2:
let y = 0;
!y ? console.log("invalid") : null
// Q3:
for (let i = 0; i <= 10; i++) {
    if (i % 2 === 0) {
        continue;
    }
    console.log(i);
}
// Q4:
let arr = [1, 2, 3, 4, 5];
console.log(arr.filter(num => num % 2 === 0));
// Q5:
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];
let mergedArray = [...array1, ...array2];
console.log(mergedArray);
// Q6:
let dayNumber = 3;
switch (dayNumber) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("please enter a valid day number (1-7)");
        break;
}
//Q7:
let stringsArray = ["a", "ab", "abc"];
let lengthsArray = stringsArray.map(str => str.length);
console.log(lengthsArray);
// Q8:
function checkDivisibility(num) {
    let div1 = 3;
    let div2 = 5;
    if (num === 0) return console.log("0 divisible by all numbers");
    if (num % div1 === 0 && num % div2 === 0) {
        console.log(`${num} is divisible by both ${div1} and ${div2}`);
    } else {
        console.log(`${num} is not divisible by ${div1} and ${div2}`);
    }
}
checkDivisibility(0);
// Q9:
let square = num => num * num;
console.log(square(5));
// Q10:
const person = {
    name: "John",
    age: 25,
}
function userInfo(person) {
    const { name, age } = person;
    console.log(`${name} is ${age} years old.`);
}
userInfo(person);

// Q11:
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum());
// Q12:
function returnPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}

returnPromise().then((message) => {
  console.log(message);
});
// Q13:
function getLargerNumber(arr) {
    return arr.reduce((max, num) => (num > max ? num : max), arr[0]);
}
console.log(getLargerNumber([-11, 5, 3, 9, 2]));
// Q14:
function getObjectKeys(obj) {
    return Object.keys(obj);
}
console.log(getObjectKeys({ a: 1, b: 2, c: 3 }));
// Q15:
let splitString = (str) => str.split(" ");
console.log(splitString("The quick brown fox"));


//--------------------------------------------------------//
// B. Part2
// Q1:
{/**
    1- forEach:
        - for arrays
        - can't use break or continue
        - doesn't work with async code
    2- for...of:
        - for arrays, strings, maps, sets, and other iterable objects
        - can use break and continue
        - works with async code using for await...of
    
*/}
// Q2:
{/**
    1- Hoisting:
        Definition: 
            mechanism where variable and function declarations are moved to the top of their containing scope so you can use variables and functions before they are declared in the code
        Example:
            console.log(x) // undefined Not ReferenceError because of hoisting
            var x = "value"
            Because while compiling it works like: 
            var x
            console.log(x)
            x = "value"


    2- Temporal Dead Zone (TDZ):
        Definition: 
            When I declare a variable using let or const JavaScript hoists it to the top of its scope but it doesn’t initialize it
            so scope starts until the variable gets its value it is in what is called the Temporal Dead Zone (TDZ) If I try to access it during this period I’ll get a ReferenceError.
        Example:
            function hello() {
                console.log(x)
                let x = "hello"
            }
            hello()
*/}
// Q3:
{/**
    1- == vs ===:
        == compares values only
        === compares values and data types
        Ex:
            console.log(5 == "5")  true
            console.log(5 === "5")  false
*/}
// Q4:
{/**
    - try catch:
        try contains block of code that may throw an error
        catch handles the error if it occurs
        They are used in async code to handle errors that may return from promises or async functions
    - EX:
        async function handlePromise() {
            try {
                const response = await fetch(....);
                const data = await response.json();

                This respones may fail sooo !!!!!!

            } catch (error) {
                console.log(error);
            }
        }
*/}

// Q5:
{/**
   type conversion:
   Converting data type manually
    Ex:
        let num = "123";
        num = Number(num);
    type coercion:
    Converting data type automatically
    Ex:
        let num = "123";
        num = +num;
*/}

