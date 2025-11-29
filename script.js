function validateEmail() {
    let email = document.getElementById("email").value;
    let emailErr = document.getElementById("emailError");

    if (email.length > 3 && email.includes("@") && email.includes(".")) {
        emailErr.style.display = "none";
        showSuccessIfValid();
        return true;
    } else {
        emailErr.style.display = "block";
        document.getElementById("success").style.display = "none";
        return false;
    }
}

function validatePassword() {
    let pass = document.getElementById("password").value;
    let passErr = document.getElementById("passError");

    if (pass.length > 8) {
        passErr.style.display = "none";
        showSuccessIfValid();
        return true;
    } else {
        passErr.style.display = "block";
        document.getElementById("success").style.display = "none";
        return false;
    }
}

function showSuccessIfValid() {
    if (validateEmail() && validatePassword()) {
        document.getElementById("success").style.display = "block";
    }
}

function handleSubmit() {
    if (!validateEmail() || !validatePassword()) {
        alert("Please fix the errors first.");
        return;
    }

    let confirmation = confirm("Are you sure you want to signup?");

    if (confirmation) {
        alert("Successful signup!");
    } else {
        location.reload(); 
    }
}
