document.getElementById("registrationForm").addEventListener("submit", function (e) {
    e.preventDefault();

    // Get values
    let name = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let course = document.getElementById("course").value;

    // Error fields
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");
    let courseError = document.getElementById("courseError");
    let successMessage = document.getElementById("successMessage");

    // Reset errors
    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    courseError.textContent = "";
    successMessage.style.display = "none";

    let isValid = true;

    // Name validation
    if (name.length < 3) {
        nameError.textContent = "Name must be at least 3 characters.";
        isValid = false;
    }

    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email.";
        isValid = false;
    }

    // Password validation
    if (password.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters.";
        isValid = false;
    }

    // Course validation
    if (course === "") {
        courseError.textContent = "Please select a course.";
        isValid = false;
    }

    // If valid
    if (isValid) {
        successMessage.style.display = "block";
        document.getElementById("registrationForm").reset();
    }
});
