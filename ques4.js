//.What would be output of the : console.log(0 || "Hello");
//console.log("" || "World");
//console.log("JS" && 100);
//console.log(null && "Test"); and why?
console.log(0 || "Hello"); // Output: "Hello" - because 0 is falsy, so it returns the second operand
console.log("" || "World"); // Output: "World" - because an empty string is falsy, so it returns the second operand
console.log("JS" && 100); // Output: 100 - because "JS" is truthy, so it returns the second operand
console.log(null && "Test"); // Output: null - because null is falsy, so it returns the first operand   

