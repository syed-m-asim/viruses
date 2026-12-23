document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('simple-appointment-form');
    const statusDiv = document.getElementById('form-status');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); 

        const formData = new FormData(form);
        const entries = Object.fromEntries(formData.entries());
        if (!entries.first_name || !entries.last_name || !entries.email || !entries.phone || !entries.date || !entries.time || !entries.doctor || !entries.reason) {
            alert('Please fill in all fields.');
            return;
        }

        alert('Your appointment has been confirmed! We will contact you soon.');

        form.reset();

        statusDiv.textContent = 'Appointment booked successfully.';
        statusDiv.classList.remove('visually-hidden');
    });
});