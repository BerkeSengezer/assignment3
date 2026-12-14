# University Course Management System

Run `npm start` with Node.js 18 or newer. `models.js` defines `Student` and locks its `id` with `Object.defineProperty`. `database.js` simulates a two-second asynchronous fetch, `analytics.js` exports the three report helpers, and `main.js` creates instances and prints the required report.

The key implementation detail is that ES modules use strict mode: trying to assign the immutable ID throws, so `main.js` catches that expected error and verifies the value stayed unchanged. An empty course or class returns an average of zero to avoid dividing by zero. The brief's sample output calls Zeynep the top student, but the supplied grades give Ali an average of 87.5 versus Zeynep's 82.5; the program follows the data and prints Ali.
