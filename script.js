document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const existingButton = document.getElementById('existing');

    // Check if there are saved credentials
    if (localStorage.getItem('username') && localStorage.getItem('password')) {
        existingButton.style.display = 'block';
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent the form from submitting normally

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('checkbox').checked;


        if (rememberMe) {
            // Store credentials in local storage
            localStorage.setItem('username', username);
            localStorage.setItem('password', password);
        } else {
            // Remove credentials from local storage
            localStorage.removeItem('username');
            localStorage.removeItem('password');
        }
    });

    existingButton.addEventListener('click', () => {
        const savedUsername = localStorage.getItem('username');
        alert(`Logged in as ${savedUsername}`);
    });
});
