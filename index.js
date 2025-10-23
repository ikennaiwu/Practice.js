//Reverse a string
function reverseString(str) {
  return str.split('').reverse().join('');
}

console.log(reverseString("Ifunanya"));

//Count characters
function countCharacters(str) {
  return str.length;
}

console.log(countCharacters("Ifunanya"));

//Capitalise word
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

console.log(capitalizeWords("i made a promise to ifunanya"))

//Find maximum and minimum
function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

console.log(findMax([2, 8, 1, 9]));
console.log(findMin([2, 8, 1, 9]));

//sum of array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

console.log(sumArray([1, 2, 3, 4]));

//filter array (filter even numbers)
function filterEven(arr) {
  return arr.filter(num => num % 2 === 0);
}

console.log(filterEven([1, 2, 3, 4, 5, 6]));

//factorials
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

console.log(factorial(10));

//prime number check
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

console.log(isPrime(7)); 
console.log(isPrime(10));

//fibonci sequence
function fibonacci(n) {
  let fib = [0, 1];
  for (let i = 2; i < n; i++) {
    fib.push(fib[i - 1] + fib[i - 2]);
  }
  return fib.slice(0, n);
}

console.log(fibonacci(7)); 