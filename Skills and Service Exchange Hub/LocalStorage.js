// Display all students
displayStudents();

function displayStudents()
{
    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    for(let i = 0; i < localStorage.length; i++)
    {
        let key = localStorage.key(i);

        // Ignore logged-in user record
        if(key === "loggedInUser")
        {
            continue;
        }

        let student =
            JSON.parse(localStorage.getItem(key));

        if(student == null)
        {
            continue;
        }

        table.innerHTML += `
        <tr>
            <td>${student.studentNumber}</td>
            <td>${student.firstName}</td>
            <td>${student.surname}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.gender}</td>
            <td>${student.dob}</td>
        </tr>
        `;
    }
}

	// Delete all students
	function clearStorage()
	{
		if(confirm("Delete every registered student?"))
		{
			localStorage.clear();

			displayStudents();

			alert("All student records have been deleted.");
		}
	}