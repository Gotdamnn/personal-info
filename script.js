document.getElementById('infoForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const phone = document.getElementById('phone').value;
    const dob = document.getElementById('dob').value;
    const gender = document.getElementById('gender').value;
    const age = document.getElementById('age').value;
    const hobby = document.getElementById('hobby').value;

    if (!firstName || !lastName || !email || !address || !phone || !dob || !gender || !age || !hobby) {
        alert("Please fill out all fields before submitting.");
        return;
    }

    const outputContent = document.getElementById('output-content');
    outputContent.innerHTML = `
        <div class="output-item"><strong>First Name:</strong> ${firstName}</div>
        <div class="output-item"><strong>Last Name:</strong> ${lastName}</div>
        <div class="output-item"><strong>Email:</strong> ${email}</div>
        <div class="output-item"><strong>Address:</strong> ${address}</div>
        <div class="output-item"><strong>Phone:</strong> ${phone}</div>
        <div class="output-item"><strong>Date of Birth:</strong> ${dob}</div>
        <div class="output-item"><strong>Gender:</strong> ${gender}</div>
        <div class="output-item"><strong>Age:</strong> ${age}</div>
        <div class="output-item"><strong>Favorite Hobby:</strong> ${hobby}</div>
    `;

    document.getElementById('output').style.display = 'block';
});

flatpickr("#dob", {
    dateFormat: "Y-m-d",
    maxDate: "today",
    defaultDate: "today",
});
