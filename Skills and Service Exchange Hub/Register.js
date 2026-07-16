function registerUser()
	{

	let firstName =
	document.getElementById("firstName").value;

	let surname =
	document.getElementById("surname").value;

	let studentNumber =
	document.getElementById("studentNumber").value;

	let email =
	document.getElementById("email").value;

	let phone =
	document.getElementById("phone").value;

	let gender =
	document.getElementById("gender").value;

	let dob =
	document.getElementById("dob").value;

	let password =
	document.getElementById("password").value;

	let confirmPassword =
	document.getElementById("confirmPassword").value;

	let terms =
	document.getElementById("terms").checked;

	if(
		firstName==""||
		surname==""||
		studentNumber==""||
		email==""||
		phone==""||
		gender==""||
		dob==""||
		password==""||
		confirmPassword==""
	)
	{
	document.getElementById("message").innerHTML=
	"Please complete all fields.";

	return;
	}

	if(password!=confirmPassword)
	{
	document.getElementById("message").innerHTML=
	"Passwords do not match.";

	return;
	}

	if(!terms)
	{
	document.getElementById("message").innerHTML=
	"You must accept the Terms and Conditions.";

	return;
	}

	// Create a student object
	let student = {

		firstName: firstName,
		surname: surname,
		studentNumber: studentNumber,
		email: email,
		phone: phone,
		gender: gender,
		dob: dob,
		password: password

	};

	// Save student in Local Storage
	localStorage.setItem(studentNumber, JSON.stringify(student));

	// Display success message
	document.getElementById("message").innerHTML =
	"Registration Successful! Redirecting to Login...";

	// Open Login page after 2 seconds
	setTimeout(function(){

	window.location.href = "Login.html";

	},2000);
	
	}