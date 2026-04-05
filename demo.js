console.log("Async Demo Start");

// setTimeout demo
setTimeout(() => {
    console.log("This runs after 2 seconds");
}, 2000);

console.log("This runs first");

// Promise example
const promiseExample = new Promise((resolve, reject) => {
    setTimeout(() => resolve("Promise resolved"), 1000);
});

promiseExample.then(result => console.log(result));

// async/await example
async function asyncExample() {
    try {
        const result = await promiseExample;
        console.log("Async/Await:", result);
    } catch (error) {
        console.log(error);
    }
}

asyncExample();

// Fetch demo
fetch("https://dummyjson.com/quotes/random")
    .then(res => res.json())
    .then(data => console.log("Fetch .then:", data))
    .catch(err => console.log(err));

async function fetchAsync() {
    try {
        const res = await fetch("https://dummyjson.com/quotes/random");
        const data = await res.json();
        console.log("Fetch async/await:", data);
    } catch (error) {
        console.log(error);
    }
}

fetchAsync();