 const form = document.getElementById("borrowForm");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const borrow = document.getElementById("borrowDate").value;
        const returned = document.getElementById("returnDate").value;

        if (returned < borrow) {
            alert("Return date cannot be earlier than borrowing date.");
            return;
        }

        const name = document.getElementById("name").value;
        const studentID = document.getElementById("studentID").value;
        const email = document.getElementById("email").value;
        const organization = document.getElementById("organization").value;
        const equipment = document.getElementById("equipment").value;
        const quantity = document.getElementById("quantity").value;
        const purpose = document.getElementById("purpose").value;

        const details = document.getElementById("details");

        details.innerHTML = `
            <p><strong>Student Name:</strong> ${name}</p>
            <p><strong>Student ID:</strong> ${studentID}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Organization:</strong> ${organization}</p>
            <p><strong>Equipment:</strong> ${equipment}</p>
            <p><strong>Quantity:</strong> ${quantity}</p>
            <p><strong>Borrowing Date:</strong> ${borrow}</p>
            <p><strong>Return Date:</strong> ${returned}</p>
            <p><strong>Purpose:</strong> ${purpose}</p>
        `;

        form.style.display = "none";
        document.getElementById("confirmation").style.display = "block";
    });