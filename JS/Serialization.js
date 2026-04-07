const fs = require('fs');

const employee = {
  id: "EMP001",
  name: "John Doe",
  email: "john@example.com",
  phone: "8988766657",
  department: "IT",
  designation: "Software Engineer",
  salary: 50000,
  Skills: ["manual", "automation", "API"]
};

// Convert JavaScript object to JSON string (serialization)
const jsonString = JSON.stringify(employee, null, 2); // pretty-print with 2 spaces

// Write JSON string to a file
fs.writeFile('employee.json', jsonString, (err) => {
  if (err) {
    console.error("Error writing file:", err);
  } else {
    console.log("JSON file created successfully!");
  }
});