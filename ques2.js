//2.Write a function greetUser(name, greeting) With greeting being "default parameter" that returns a greeting message using the provided name and greeting.
function greetUser(name, greeting = "Hello") {
    return `${greeting}, ${name}!`;
}
//Example usage:

console.log(greetUser("Alice")); // Output: "Hello, Alice!"
console.log(greetUser("Bob", "Hi")); // Output: "Hi, Bob!"
