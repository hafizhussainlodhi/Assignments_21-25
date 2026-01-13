//=============================================
// Chapter 20-25: STRING METHODS 
//=============================================

// Q1: Full name greet
document.write("<h3>Q1</h3>");
let firstName = prompt("Enter your first name:");
let lastName = prompt("Enter your last name:");
let fullName = firstName + " " + lastName;
document.write("Hello " + fullName + " Welcome! <br>");


// Q2: Favorite mobile model & its length
document.write("<h3>Q2</h3>");
let mobileModel = prompt("Enter your favorite mobile phone model:");
document.write("My favorite mobile phone is: " + mobileModel + "<br>");
document.write("Length of string: " + mobileModel.length + "<br>");


// Q3: Index of "n" in "Pakistani"
document.write("<h3>Q3</h3>");
let word = "Pakistani";
document.write("String: " + word + "<br>");
document.write("Index of 'n': " + word.indexOf("n") + "<br>");


// Q4: Last index of "l" in "Hello World"
document.write("<h3>Q4</h3>");
let word2 = "Hello World";
document.write("String: " + word2 + "<br>");
document.write("Last index of 'l': " + word2.lastIndexOf("l") + "<br>");


// Q5: Character at 3rd index in "Pakistani"
document.write("<h3>Q5</h3>");
let word3 = "Pakistani";
document.write("String: " + word3 + "<br>");
document.write("Character at 3rd index: " + word3.charAt(3) + "<br>");


// Q6: Using concat() method
document.write("<h3>Q6</h3>");
let fname = prompt("Enter your first name:");
let lname = prompt("Enter your last name:");
let fullName2 = fname.concat(" ", lname);
document.write("Hello, " + fullName2 + "! Welcome <br>");


// Q7: Replace "Hyder" with "Islam"
document.write("<h3>Q7</h3>");
let city = "Hyderabad";
let newCity = city.replace("Hyder", "Islam");
document.write("Old city: " + city + "<br>");
document.write("New city: " + newCity + "<br>");


// Q8: Replace all "and" with "&"
document.write("<h3>Q8</h3>");
let message = "Ali and Sami are best friends. They play cricket and football together.";
let changeAnd = message.replaceAll("and", "&");
document.write("Old message: " + message + "<br>");
document.write("New message: " + changeAnd + "<br>");


// Q9: Convert string "472" to number
document.write("<h3>Q9</h3>");
let strNum = "472";
let num = Number(strNum);
document.write("Value: " + strNum + " (Type: " + typeof strNum + ") <br>");
document.write("Value: " + num + " (Type: " + typeof num + ") <br>");


// Q10: Convert input to capital letters
document.write("<h3>Q10</h3>");
let userInput1 = prompt("Enter your name:");
document.write("User Input: " + userInput1 + "<br>");
document.write("Upper Case: " + userInput1.toUpperCase() + "<br>");


// Q11: Convert input to Title Case
document.write("<h3>Q11</h3>");
let userInput2 = prompt("Enter your name:");
let titleCase = userInput2.charAt(0).toUpperCase() + userInput2.slice(1).toLowerCase();
document.write("User Input: " + userInput2 + "<br>");
document.write("Title Case: " + titleCase + "<br>");


// Q12: Convert number to string and remove dot
document.write("<h3>Q12</h3>");
let num2 = 35.36;
let result = num2.toString().replace(".", "");
document.write("Number: " + num2 + "<br>");
document.write("Result: " + result + "<br>");


// Q13: Username validation
document.write("<h3>Q13</h3>");
let userName = prompt("Enter Your Username:");
if (/[@!#\.]/.test(userName)) {
    alert("Please enter a valid username (No special characters allowed).");
} else {
    alert("Welcome, " + userName + "!");
}


// Q14: Search in array (case insensitive)
document.write("<h3>Q14</h3>");
let bakery = ["cake", "apple pie", "cookie", "chips", "patties"];
let order = prompt("Welcome to ABC Bakery! What do you want to order?");
let searchItem = order.toLowerCase();

if (bakery.map(item => item.toLowerCase()).includes(searchItem)) {
    alert(order + " is available at index " + bakery.indexOf(searchItem) + " in our bakery.");
} else {
    alert("We are sorry, " + order + " is not available in our bakery.");
}


// Q15: Password validation
document.write("<h3>Q15</h3>");
let password = prompt("Enter your password:");
if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
} else if (!isNaN(password[0])) {
    alert("Password cannot begin with a number.");
} else if (/[a-zA-Z]/.test(password) && /\d/.test(password)) {
    alert("Password is valid!");
} else {
    alert("Password must contain both alphabets and numbers.");
}


// Q16: String to Array using split
document.write("<h3>Q16</h3>");
let uni = "University of Karachi";
let arr = uni.split("");
for (let i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br>");
}


// Q17: Last character of user input
document.write("<h3>Q17</h3>");
let userInput3 = prompt("Enter your name:");
let lastChar = userInput3[userInput3.length - 1];
document.write("User Input: " + userInput3 + "<br>");
document.write("Last character: " + lastChar + "<br>");


// Q18: Count occurrences of "the"
document.write("<h3>Q18</h3>");
let text = "The quick brown fox jumps over the lazy dog";
let lowerText = text.toLowerCase();
let count = lowerText.split("the").length - 1;
document.write("Text: " + text + "<br>");
document.write("There are " + count + " occurrence(s) of word 'the'");

