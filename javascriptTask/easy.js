//reverse a string

function reverseStr(a) {
  return a.split("").reverse().join("");
}
console.log(reverseStr("sasirekha"));

//to check the given number is prime or not
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log(isPrime(11));

//Write a function to remove duplicates from an array.
function remove(arr) {
  return arr.filter((value, index) => arr.indexOf(value) === index);
}
console.log(
  remove(["sasi", "rekha", "sasi", "kumar", 11, 11, 22, 3, 4, 50, 55])
);

//Write a function to count the occurrences of each element in an array.

function count(abc) {
  let counts = {};
  abc.forEach((item) => {
    counts[item] = (counts[item] || 0) + 1;
  });
  return counts;
}
console.log(count(["sasi", "rekha", "sasi", "kumar", "a", "a", 1, 1, 2]));

//Create a function to check if a string is a palindrome.

function palindrome(string) {
  const reverseStr = string.split("").reverse().join("");

  return string === reverseStr;
}
console.log(palindrome("malayalam"));
console.log(palindrome("raar"));
console.log(palindrome("sasai"));

//Create a function to flatten a nested array.
const arr = ["a", "b", ["c", "d", "e"], ["f", "g"]];
const newArr = arr.flat(Infinity);
console.log(newArr);

//debounce
function debounce(func, delay) {
  let timeout;

  return function (...args) {
    if (timeout) clearTimeout(timeout);

    timeout = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

//map method for arrays

const familyMem = ["sasi", "gowtham", "sharni", "poongodi"];
familyMem.push("alagappan");

const newFamilyMem = familyMem.map((member) => {
  return member.toUpperCase();
});
console.log(newFamilyMem);

//debounce
function debounce(func, delay) {
  let timeout;

  return function (...args) {
    if (timeout) clearTimeout(timeout);

    timeout = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// Function to call
function search(query) {
  console.log("Searching for:", query);
}

const debouncedSearch = debounce(search, 500);
debouncedSearch("a");
debouncedSearch("ab");
debouncedSearch("abc");

//Write a function to deep clone an object.

const original = {
  name: "Sasi",
  age: 25,
  hobbies: ["coding", "reading"],
  address: {
    city: "Chennai",
  },
};
const copy = JSON.parse(JSON.stringify(original));
copy.name = "sasirekha";
copy.hobbies.push("traveling");
copy.address.city = "salem";

console.log("Original:", original);
console.log("Copy:", copy);

//Build a function to generate a Fibonacci  sequence up to n terms.
function fibonacci(n) {
  const num = [];

  for (let i = 0; i < n; i++) {
    if (i === 0) {
      num.push(0);
    } else if (i === 1) {
      num.push(1);
    } else {
      num.push(num[i - 1] + num[i - 2]);
    }
  }
  return num;
}
console.log(fibonacci(10));

//Create a promise-based implementation of setTimeout.

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
async function settimeout() {
  console.log("Start");
  await delay(5000);
  console.log("Executed after 5 seconds");
}
settimeout();

//Build a custom event emitter class.

class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(listener);
  }

  emit(event, ...args) {
    if (this.events[event]) {
      this.events[event].forEach((listener) => listener(...args));
    }
  }
}
