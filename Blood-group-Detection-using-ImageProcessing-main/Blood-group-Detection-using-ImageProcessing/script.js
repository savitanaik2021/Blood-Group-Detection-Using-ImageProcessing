function handleSubmit(event) {
    // Prevent form submission
    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;



    // Display the confirmation message and user details
    document.getElementById("confirmationMessage").classList.remove("hidden");

    document.getElementById("displayName").innerText = name;
    document.getElementById("displayEmail").innerText = email;
    document.getElementById("displayPhone").innerText = phone;
    document.getElementById("displayAddress").innerText = address;

    // Optionally, clear the form after submission
    document.getElementById("registrationForm").reset();
}





