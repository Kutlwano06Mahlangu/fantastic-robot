function login()
{
    // Get the values entered by the user
    let studentNumber = document.getElementById("studentNumber").value;
    let password = document.getElementById("password").value;

    // Retrieve the student's information from Local Storage
    let student = JSON.parse(localStorage.getItem(studentNumber));

    // Check if the student exists
    if(student == null)
    {
        alert("Student account not found.");
        return;
    }

    // Check the password
    if(student.password === password)
    {
        
		// Save logged in student
		localStorage.setItem("loggedInUser",
		student.studentNumber);

		// Create OTP
		let otp =
		Math.floor(100000 + Math.random()*900000);

		// Save OTP
		localStorage.setItem("OTP", otp);

		// Demo
		alert("Verification Code: " + otp);

		// Open OTP page
		window.location.href="OTP.html";

    }
    else
    {
        alert("Incorrect password.");
    }
}