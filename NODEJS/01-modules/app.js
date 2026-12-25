//use require to import modules
const math = require('../math') 

console.log(math.subtrac(2,5))
console.log(math.add(2,5));

//to destructurize imports:

const {add}= require('../math')
console.log(add(2,5));
