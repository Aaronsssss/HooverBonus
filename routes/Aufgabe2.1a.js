/*
* Different ways of creating Objects with JavaScript:
* reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects
* */

// Object literal
const s1 = { name: "Max Mustermann", age: 32 };

// Constructor function
function ReturnSalesman(name, sales) {
    this.name = name;
    this.sales = sales;
}

const s2 = new ReturnSalesman("Max Mustermann", 32);

// ES6 Class
class Salesman {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
const s3 = new Salesman("Max Mustermann", 32);


/*
* Using Callback functions
* */

// Example of a function that takes a callback function as an argument
function greetUser(name, callback) {
    console.log("Hello, " + name + "!");
    callback();
}
// The callback function to be used for this example:
function sayGoodbye() {
    console.log("Goodbye!");
}
// usage
greetUser("Max", sayGoodbye);

//"Pyramid of doom" with chained callbacks (fictional functions)
getSalesman(salesmanId, function(salesman) {
    getSalesRecords(salesman.id, function(records) {
        getPerformanceRating(salesman.id, function(rating) {
            calculateBonus(records, rating, function(bonus) {
                console.log("Bonus: " + bonus);
            }, function(err) {
                console.error("Error calculating bonus", err);
            });
        }, function(err) {
            console.error("Error fetching performance data:", err);
        });
    }, function(err) {
        console.error("Error fetching sales records:", err);
    });
}, function(err) {
    console.error("Error fetching salesman:", err);
});


/*
* Promises and error handling
* reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise
* */

//function returning a promise
function getSalesman(id, callback) {
    return new Promise((resolve, reject) => {
        let data = getSalesmanFromDB(id);
        // resolving or rejecting the promise
        if (!data) {
            reject(new Error("Salesman not found"));
        } else {
            resolve(data);
        }
    })
}
getSalesman(1)
    .then(salesman => console.log(salesman));


/*
* Async and Await
* reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function
* */

async function calculateBonus(salesdata) {
    let sum = 0
    for (let record of salesdata) {
        sum += record.amount * 0.1;
    }
    return sum;
}

async function main() {
    try {
        let bonus = await calculateBonus([1,2,3,4,5])
        console.log(bonus);
    } catch (err) {
        console.error(err);
    }
}


/*
* REST-based interface in Express.js
* reference: https://expressjs.com/en/guide/routing.html
* */

const express = require('express');
const app = express();

// Define endpoint for retrieving users
app.get('/api/users', (req, res) => {
    // Simulate fetching users from a database or other source
    res.json([{ name: "Max" }, { name: "Erika" }]);
});
// Start the server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});


/*
* Using package Axios for consuming a REST-based interface
* reference: https://www.npmjs.com/package/axios
* */

const axios = require('axios');

//communicating with endpoint
axios.get('http://localhost:3000/api/users')
    //handling response
    .then(response => {
        console.log(response.data);
    })
    .catch(error => {
        console.error(error);
    });


/*
* Handling cookies in Express.js (using cookie-parser)
* reference: https://expressjs.com/en/resources/middleware/cookie-parser.html
* */

const cookieParser = require('cookie-parser');

app.use(cookieParser());

//Setting cookies
app.get('/set-user', (req, res) => {
    res.cookie('name', 'Max');
    res.send('Cookie set');
});
//Retrieving cookies
app.get('/get-user', (req, res) => {
    res.send(req.cookies.user);
});
//Deleting cookies
app.get('/delete-user', (req, res) => {
    res.clearCookie('user');
    res.send('Cookie deleted');
});


/*
* module for implementing the calculation of the bonus
* */

//example function
function calculateBonus(salesdata) {
    let sum = 0
    for (let record of salesdata) {
        sum += record.amount * 0.1;
    }
    return sum;
}
//making function available for other modules
module.exports = calculateBonus;

//usage:
const bonus = require('./Aufgabe2.1a');
console.log(bonus([1,2,3]));


/*
* Observer pattern implementation with RxJS
* */

import { Subject } from 'rxjs';

const sales = new Subject();

// Observe sales stream and log each sale
sales.subscribe(sale => {
    console.log(sale.name + " sold hoovers for " + sale.amount + "€");
});

// Emit sales data
sales.next({ name: 'Max', amount: 500 });
sales.next({ name: 'Erika', amount: 1500 });

/*
* Definitions:
*   Asynchrony:
*       "The term asynchronous refers to two or more objects or events that do not exist or happen at the same time, that is, they are not synchronous. When multiple related things happen without any being dependent on the completion of previous happenings, they are asynchronous."
*       source: https://developer.mozilla.org/en-US/docs/Glossary/Asynchronous
*   Parallelism:
*       "Parallel computing is a type of computation in which many calculations or processes are carried out simultaneously."
*       source: https://en.wikipedia.org/wiki/Parallel_computing
*   Concurrency:
*       "In computer science, concurrency refers to the ability of a system to execute multiple tasks through simultaneous execution or time-sharing (context switching), sharing resources and managing interactions."
*       source: https://en.wikipedia.org/wiki/Concurrency_(computer_science)
* */