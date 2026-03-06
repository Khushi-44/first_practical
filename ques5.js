//.What would be the output and why: console.log(0 || 10);
//console.log(0 ?? 10);

//console.log(null || 20);
//console.log(null ?? 20);?
console.log(0 || 10); // Output: 10 - because 0 is falsy, so it returns the second operand
console.log(0 ?? 10); // Output: 0 - because nullish coalescing operator (??) only considers null and undefined as nullish, so it returns the first operand     

console.log(null || 20); // Output: 20 - because null is falsy, so it returns the second operand
console.log(null ?? 20); // Output: 20 - because null is considered nullish, so it returns the second operand

