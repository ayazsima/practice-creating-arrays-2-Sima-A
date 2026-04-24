// Task 1: Initialize the Array
// 1. Create an array with a size of seven.
// 2. Fill all slots with the string "Hello"using .fill
// 3. Log your array and confirm it has seven elements, all set to"Hello".

let greetings = Array(7).fill("Hello");
console.log(greetings);
console.log(greetings.length === 7); 

// Task 2: Update the Array
// 1. Now, fill only part of the array with a different string or number using
// .fill. For example, you might fill it with “Hi” or 2 or 5. You will need to
// decide how many slots in the array to change.
// 2. Log your new changes.
greetings.fill('Hi',2,3);
greetings.fill('Welcome',4,6);
console.log(greetings); 

// Task 3: Populate the Array with a for Loop
// 1. Create a new array with a size of five.
// 2. Using a for Loop, assign each slot a numeric value that is index * 10
// 3. Log your results to confirm the array contains the correct values: 0, 10, 20,
// 30, 40.
let array = Array(5);
for (i = 0; i< array.length; i++){
array[i] = i*10;
}
console.log(array);