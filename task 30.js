// Student details (won't change)
const studentName = "Nawshaba";
const studentAge = 25;
const courseName = "MERN Stack Development";
const courseFee = 20000;
const discountRate = 10;

// Status (will change)
let registrationStatus = "Pending";
console.log("Registration Status:", registrationStatus);

// Re assign
registrationStatus = "Approved";
console.log("Updated Status:", registrationStatus);

// Calculations
const discountAmount = courseFee * discountRate / 100;
const finalFee = courseFee - discountAmount;


console.log("Name:", studentName);
console.log("Age:", studentAge);
console.log("Course:", courseName);
console.log("Status:", registrationStatus);
console.log("Course Fee: Rs.", courseFee);
console.log("Discount (10%): Rs.", discountAmount);
console.log("Final Fee: Rs.", finalFee);