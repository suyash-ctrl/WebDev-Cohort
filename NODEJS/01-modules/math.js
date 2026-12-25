//as an example of module we add any math functions to this js file which we will then use in our main app js file

function add(a, b) {
  return a + b;
}

function subtrac(a, b) {
  return a - b;
}
module.exports = { add, subtrac }; //use object to export multiple things

//to export anonymous functions, we can:

exports.add = (a,b)=>a+b
//here add is not the function name but rather just a property or simply said its a reference name used to use that particular function, hence an anonymous function
