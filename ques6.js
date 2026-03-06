//Debug the code: function showMessage(message) {
//  const finalMessage = message || "No message provided";
//  return finalMessage;
//}

//console.log(showMessage(""));
function showMessage(message) {
    const finalMessage = message || "No message provided";
    return finalMessage;
}   

console.log(showMessage("")); // Output: "No message provided" - because an empty string is falsy, so it returns the default message

