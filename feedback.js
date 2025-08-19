function validateForm() {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name === "") {
        alert("Please enter your name.");
        nameInput.focus();
        return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        alert("Please enter your email.");
        emailInput.focus();
        return false;
    } else if (!emailPattern.test(email.toLowerCase())) {
        alert("Please enter a valid email address.");
        emailInput.focus();
        return false;
    }

    if (message === "") {
        alert("Please enter your feedback.");
        messageInput.focus();
        return false;
    }

    alert("Thank you for your feedback!");
    return true;
}
