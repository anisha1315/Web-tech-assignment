document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault(); 

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let age = document.getElementById("age").value.trim();
    let message = document.getElementById("message");

    if (name === "" || email === "" || age === "") {
        message.style.color = "red";
        message.textContent = "All fields are required!";
        return;
    }

    if (age < 18) {
        message.style.color = "red";
        message.textContent = "Age must be 18 or above!";
        return;
    }

    message.style.color = "green";
    message.textContent = "Form submitted successfully!";
});