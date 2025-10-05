// =========================================================
// PART 1: Variable Declarations and Conditionals
// =========================================================

// Variable Declarations
// 1. Using const for a value that won't change (constant)
const siteName = "JS Assignment Demo";

// 2. Using let for a value that might be reassigned
let userScore = 85;

// 3. Using var (older style, generally avoided in new code)
var favoriteNumber = 42;

console.log("--- PART 1: Variables & Conditionals ---");
console.log(`Site Name (const): ${siteName}`);
console.log(`Initial User Score (let): ${userScore}`);

// Update the 'let' variable
userScore = userScore + 5;
console.log(`Updated User Score (let): ${userScore}`);


// Conditional Statement (if/else if/else)
const passingScore = 70;

if (userScore >= 90) {
    console.log("Conditional: Excellent score!");
} else if (userScore >= passingScore) {
    console.log("Conditional: You passed!"); // This block executes (90 >= 70 is true)
} else {
    console.log("Conditional: You need to review.");
}


// =========================================================
// PART 2: Custom Functions
// =========================================================

// Custom Function 1: A function that takes two numbers and returns their product.
function calculateProduct(a, b) {
    // This is a simple reusable function.
    return a * b;
}

// Custom Function 2: A function that performs a DOM update and calls another function.
function runFunctionAndDOMUpdate() {
    // 1. Call another custom function
    const result = calculateProduct(7, 6); // 42

    // 2. Perform DOM Interaction (Update Text - Part 4)
    const outputElement = document.getElementById("function-output");
    outputElement.textContent = `Function 1 executed! 7 * 6 = ${result}. This text was updated via the DOM.`;

    console.log("Function: runFunctionAndDOMUpdate executed and updated the DOM.");
}

// =========================================================
// PART 3: Loop Examples
// =========================================================

console.log("\n--- PART 3: Loop Examples ---");

// Loop Example 1: Standard 'for' loop for iterating over an array (and DOM interaction)
const colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
const listElement = document.getElementById("loop-list-output"); // Get the UL element

console.log("Loop: 'for' loop is generating a list in the HTML.");

for (let i = 0; i < colors.length; i++) {
    // DOM Interaction (Create & Append Element - Part 4)
    const listItem = document.createElement("li"); // Create a new list item element
    listItem.textContent = `Color ${i + 1}: ${colors[i]}`;
    listElement.appendChild(listItem); // Add the new item to the list
}


// Loop Example 2: 'while' loop for a specific count
let counter = 0;
const limit = 3;

console.log("Loop: 'while' loop output:");
while (counter < limit) {
    console.log(`  Loop Count: ${counter + 1}`);
    counter++; // Important: increment the counter to avoid an infinite loop
}


// =========================================================
// PART 4: DOM Interactions (3 Examples)
// =========================================================

// DOM Interaction 1: Displaying a variable value on page load
// Target the span element to display the 'favoriteNumber'
const favNumberSpan = document.getElementById("fav-number-output");
favNumberSpan.textContent = favoriteNumber;
console.log("\nDOM Interaction 1: favoriteNumber displayed on load.");


// DOM Interaction 2: Attaching an event listener to the button
// This interaction connects the HTML button to Custom Function 2
const button = document.getElementById("execute-function-btn");

// Use an event listener to call the function when the button is clicked
button.addEventListener("click", runFunctionAndDOMUpdate);
console.log("DOM Interaction 2: Event listener attached to button.");


// DOM Interaction 3: Modifying a style property
// After a delay, change the header's background color.
setTimeout(() => {
    const header = document.querySelector('header');
    // Change the CSS style directly using the DOM API
    header.style.backgroundColor = '#dc3545'; // Changed to a red color
    console.log("DOM Interaction 3: Header background color changed via setTimeout.");
}, 3000); // Wait 3 seconds before executing