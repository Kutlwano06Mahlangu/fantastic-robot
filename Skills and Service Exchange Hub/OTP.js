function verifyOTP()
{

	let enteredOTP =
	document.getElementById("otp").value;

	let savedOTP =
	localStorage.getItem("OTP");

	if(enteredOTP === savedOTP)
	{

	localStorage.removeItem("OTP");

	alert("Verification Successful!");

	window.location.href="Index.html";

	}
	else
	{

	alert("Incorrect Verification Code.");

	}

}