//1.Write a function calculateTotal(price, deliveryFee) , with delivery fees being "default parameter"that returns the total cost of an order by adding the price and the delivery fee.
function calculateTotal(price, deliveryFee = 5) {
    return price + deliveryFee;
}
//Example usage:

console.log(calculateTotal(20)); // Output: 25 (20 + 5)
console.log(calculateTotal(20, 10)); // Output: 30 (20 + 10)


