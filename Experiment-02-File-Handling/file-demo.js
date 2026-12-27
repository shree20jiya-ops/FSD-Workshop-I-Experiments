const fs = require('fs');

// Write data into a file
fs.writeFileSync('student.txt', 'Hello! This is Experiment 2.');

// Read data from the file
const data = fs.readFileSync('student.txt', 'utf8');
console.log('File Content:', data);

// Append data to the file
fs.appendFileSync('student.txt', '\nNode.js File Handling');

// Read updated data
const updatedData = fs.readFileSync('student.txt', 'utf8');
console.log('Updated Content:\n', updatedData);