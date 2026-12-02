const productName = "Shoes";
const productPrice = 1500;
const quantity = 3;
const discount = 500;

const totalAmount = productPrice * quantity;
const finalTotal = totalAmount - discount;

console.log("Product Name:", productName);
console.log("Price: Rs.", productPrice);
console.log("Quantity:", quantity);
console.log("Total Amount: Rs.", totalAmount);
console.log("Discount: Rs.", discount);
console.log("Final Total: Rs.", finalTotal);