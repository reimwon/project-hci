function showSection(section) {
    document.querySelectorAll('.section').forEach(function(div) {
        div.classList.remove('active');
    });
    document.getElementById(section).classList.add('active');
}

(function() {
    emailjs.init('YOUR_EMAILJS_USER_ID'); // Replace with your EmailJS user ID
})();

function sendEmail() {
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (!firstName || !lastName || !email || !message) {
        alert('All fields are required.');
        return;
    }

    const emailParams = {
        firstName: firstName,
        lastName: lastName,
        email: email,
        message: message,
        recipient_email: 'justinxray123@gmail.com'
    };

    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', emailParams)
        .then(response => {
            alert('Email sent successfully!');
        })
        .catch(error => {
            alert('Failed to send email. Please try again later.');
            console.error('EmailJS error:', error);
        });
}