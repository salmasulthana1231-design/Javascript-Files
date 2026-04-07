const fs = require('fs');

// Read the JSON file
fs.readFile('employee.json', 'utf8', (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }

  // Deserialize JSON
  const employee = JSON.parse(data);

  // Print mobile number
  console.log("Mobile", employee.phone);

  // Check if "API" skill exists
  if (employee.skills && employee.skills.includes("API")) {
    console.log("Yes, Employee has API Skill set");
  } else {
    console.log("No, Employee does NOT have API Skill set");
  }
});
