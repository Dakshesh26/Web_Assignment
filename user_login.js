// to store user credentials
const storedCredentials = {};

// SignUp Function
function signUp() {
    const username = document.getElementById('signup-username').value.trim();
    const password = document.getElementById('signup-password').value.trim();

    if (username && password) {
        storedCredentials[username] = password;
        displayMessage(`Welcome, ${username}! You have successfully signed up.`, 'green');
        clearInputs();
    } else {
        displayMessage('Please fill in all fields to sign up.', 'red');
    }
}

// LogIn Function
function logIn() {
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();

    if (storedCredentials[username] === password) {
        displayMessage(`Hello, ${username}! Redirecting to the main page...`, 'green');
        setTimeout(() => {
            window.location.href = 'homepage.html'; 
        }, 1500);
    } else {
        displayMessage('Invalid username or password. Please try again.', 'red');
    }
}

// to display messages
function displayMessage(message, color) {
    const messageElement = document.getElementById('message');
    messageElement.textContent = message;
    messageElement.style.color = color;
}

//to clear input fields
function clearInputs() {
    document.getElementById('signup-username').value = '';
    document.getElementById('signup-password').value = '';
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';


    // for the footer form
    document.addEventListener("DOMContentLoaded", function () {
        const footerForm = document.querySelector("footer form");
    
    
        footerForm.addEventListener("submit", function (event) {
            alert("Subscribed successfully!"); 
        });
    });
}
