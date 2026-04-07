const jsonData = '{"id":"EMP001","name":"John Doe","phone":"9876543210"}';

const emp = JSON.parse(jsonData);

console.log("Name:", emp.name);
console.log("Phone:", emp.phone);