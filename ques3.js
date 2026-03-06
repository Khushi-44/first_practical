//.What would be the output and why? function greet(name = "Guest") {
//  return "Hello " + name;
//}

//console.log(greet(undefined));
//console.log(greet(null));
//console.log(greet(""));
//Output:
//Hello Guest
//Hello null
//Hello
function greet(name = "Guest") {
    return "Hello " + name;
}

console.log(greet(undefined)); // Output: "Hello Guest" - because undefined triggers the default parameter
console.log(greet(null)); // Output: "Hello null" - because null is a valid value and does not trigger the default parameter
console.log(greet("")); // Output: "Hello " - because an empty string is a valid value and does not trigger the default parameter

