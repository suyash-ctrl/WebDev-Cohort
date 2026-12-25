const fs = require("fs"); //fs is file system module required for file handling. fs is built in
// import fs from 'node:fs' modern wqay of importing

fs.writeFileSync("./test.txt", "Hey There!");
//this makes a test file and writes hey there into it. Sync means it was a synchronous call. any update in hey there overwrites the old data and test file is created again

//async
fs.writeFile("./test.txt", "hey there async", (err) => {});

//how to read a file synchronously
const res = fs.readFileSync("./contacts.txt", "utf-8");
console.log(res);
//synchronous read calls successfully returns the read value to a variable

//if we read it asynchronously, we dont get any return value so we cant store async read in a variable, we have to give callback function to successfully read the data asynchronously

fs.readFile("./contacts.txt", "utf-8", (err, res) => {
  if (err) {
    console.log("error received", err);
  }
  console.log(res);
});

//appending

fs.appendFileSync("./test.txt", 'suyash');
