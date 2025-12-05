// Ques 1
let firstName = prompt("Enter first name:");
let lastName = prompt("Enter last name:");

let fullName = firstName + " " + lastName;
alert("Hello " + fullName);

// ques 2
let model = prompt("Enter your favorite mobile model:");
alert("Length of input: " + model.length);

// ques 3
let word = "Pakistani";
let index = word.indexOf("n");
alert("Index of 'n': " + index);

// ques 4
let word = "Hello World";
let index = word.lastIndexOf("l");
alert("Last index of 'l': " + index);

// ques 5
let word = "Pakistani";
alert("Character at index 3: " + word.charAt(3));

// ques 6
let first = prompt("Enter first name:");
let last = prompt("Enter last name:");

let full = first.concat(" ", last);
alert("Hello " + full);

// ques 7
let city = "Hyderabad";
let newCity = city.replace("Hyder", "Islam");
alert(newCity);

// ques 8
let message = "Ali and Sami are best friends. They play cricket and football together.";
let newMessage = message.replaceAll("and", "&");
alert(newMessage);

// ques 9
let str = "472";
let num = Number(str);

alert("Value: " + num + "\nType: " + typeof(num));

// ques 10
let input = prompt("Enter text:");
alert(input.toUpperCase());

// ques11
let text = prompt("Enter text:");
let firstChar = text[0].toUpperCase();
let rest = text.slice(1).toLowerCase();

alert(firstChar + rest);

// ques 12
let num = 35.36;
let str = num.toString().replace(".", "");
alert(str);

// ques 13
let username = prompt("Enter username:");
let invalid = ["@", ".", ",", "!"];

let isInvalid = false;

for (let i = 0; i < invalid.length; i++) {
    if (username.includes(invalid[i])) {
        isInvalid = true;
    }
}

if (isInvalid) {
    alert("Please enter a valid username.");
} else {
    alert("Username is valid.");
}

// ques 14
let A = ["cake", "apple pie", "cookie", "chips", "patties"];

let user = prompt("Enter item to search:").toLowerCase();

if (A.includes(user)) {
    alert(user + " is available.");
} else {
    alert(user + " is NOT available.");
}

// ques 15
let password = prompt("Enter password:");

if (password.length < 6) {
    alert("Password must be at least 6 characters.");
}
else if (!isNaN(password[0])) {
    alert("Password should not start with a number.");
}
else {
    let hasNumber = false;
    let hasLetter = false;

    for (let i = 0; i < password.length; i++) {
        if (!isNaN(password[i])) {
            hasNumber = true;
        }
        if (isNaN(password[i])) {
            hasLetter = true;
        }
    }

    if (hasLetter && hasNumber) {
        alert("Valid Password!");
    } else {
        alert("Password must contain letters and numbers.");
    }
}

// ques 16
let university = "University of Karachi";
let arr = university.split(" ");

for (let i = 0; i < arr.length; i++) {
    document.write(arr[i] + "<br>");
}

// ques 17
let input = prompt("Enter something:");
let lastChar = input.charAt(input.length - 1);

alert("Last character: " + lastChar);

// ques 18
let text = "The quick brown fox jumps over the lazy dog";
let lower = text.toLowerCase();

let count = (lower.match(/the/g) || []).length;

alert("Occurrences of 'the': " + count);

