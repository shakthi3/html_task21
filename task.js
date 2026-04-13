//1. Use map to double all numbers in an array.

let a = [1, 2, 3, 4, 5];
a.map((item) => console.log(item * 2));

//2. Use filter to get even numbers from an array.

let b = [1, 2, 24, 45, 62, 33];
console.log(b.filter((item) => item % 2 === 0));

//3. Use reduce to find the sum of an array.

let c = [1, 3, 4, 6];
function add() {
  console.log(c.reduce((accumulator, item) => accumulator + item, 0));
}
add();

// 4. Find the first number greater than 10.

let d = [1, 33, 2, 7, 82];
console.log(d.find((item) => item > 10));

//5. Check if array includes a specific value.

let e = [3, 92, 86, 33];
console.log(e.includes(33));
