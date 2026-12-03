
// ==========================================
// TEMPLATE LITERALS AND ARROW FUNCTIONS
// ==========================================


// 1. MULTILINE STRING USING TEMPLATE LITERALS

console.log("===== MULTILINE STRING =====");

let studentDetails = `
Student Name: Liya Nangu
Age: 2
Course: Software Development
College: Cape Town College
`;

console.log(studentDetails);


// 2. FUNCTION USING TEMPLATE LITERALS FOR HTML GENERATION

console.log("===== HTML GENERATION =====");

const generateHTML = (name, age, course) => {
    return `
    <div>
        <h2>Student Information</h2>
        <p>Name: ${name}</p>
        <p>Age: ${age}</p>
        <p>Course: ${course}</p>
    </div>
    `;
};

let studentHTML = generateHTML(
    "Mbali Pampi",
    21,
    "Web Development"
);

console.log(studentHTML);


// 3. CONVERT REGULAR FUNCTIONS TO ARROW FUNCTIONS

console.log("===== ARROW FUNCTIONS =====");

// Arrow function for addition
const addNumbers = (a, b) => {
    return a + b;
};

// Arrow function for subtraction
const subtractNumbers = (a, b) => {
    return a - b;
};

// Arrow function for greeting
const greetStudent = (name) => {
    return `Hello, ${name}! Welcome to JavaScript.`;
};

console.log("Addition:", addNumbers(10, 20));
console.log("Subtraction:", subtractNumbers(30, 10));
console.log("Greeting:", greetStudent("Mbali Pampi"));


// 4. ARROW FUNCTIONS WITH ARRAY METHODS

console.log("===== ARRAY METHODS =====");

let numbers = [10, 20, 30, 40, 50];

// MAP: Multiply every number by 2
const doubledNumbers = numbers.map(number => number * 2);

console.log("Original Numbers:", numbers);
console.log("Doubled Numbers:", doubledNumbers);


// FILTER: Find numbers greater than 25
const filteredNumbers = numbers.filter(number => number > 25);

console.log("Numbers Greater Than 25:", filteredNumbers);


// REDUCE: Calculate the total
const total = numbers.reduce((sum, number) => sum + number, 0);

console.log("Total Sum:", total);


// FOREACH: Display each number
console.log("Each Number:");

numbers.forEach(number => {
    console.log(number);
});


// ==========================================
// END OF PROGRAM
// ==========================================
