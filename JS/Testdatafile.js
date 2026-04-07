
const fs = require('fs');
const employeeData = require('./testData'); // import input data

// Serialize JS object to JSON string
const jsonString = JSON.stringify(employeeData, null, 2); // pretty-print with 2 spaces

// Write to a JSON file
fs.writeFile('employee.json', jsonString, (err) => {
  if (err) {
    console.error("Error writing file:", err);
  } else {
    console.log("JSON file created successfully!");
  }
});