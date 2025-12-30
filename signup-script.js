// Password Toggle Functionality
document.querySelectorAll('.toggle-password').forEach(button => {
    button.addEventListener('click', function () {
        const targetId = this.getAttribute('data-target');
        const input = document.getElementById(targetId);

        if (input.type === 'password') {
            input.type = 'text';
        } else {
            input.type = 'password';
        }
    });
});

// Form Validation
document.getElementById('signupForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const retypePassword = document.getElementById('retypePassword').value;

    // Clear previous error states
    clearErrors();

    let isValid = true;

    // Validate full name
    if (fullname === '') {
        showError('fullname', 'Full name is required');
        isValid = false;
    }

    // Validate email
    if (email === '') {
        showError('email', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('email', 'Please enter a valid email');
        isValid = false;
    }

    // Validate password
    if (password === '') {
        showError('password', 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showError('password', 'Password must be at least 6 characters');
        isValid = false;
    }

    // Validate retype password
    if (retypePassword === '') {
        showError('retypePassword', 'Please retype your password');
        isValid = false;
    } else if (password !== retypePassword) {
        showError('retypePassword', 'Passwords do not match');
        isValid = false;
    }

    if (isValid) {
        // Form is valid, you can submit the data here
        console.log('Form submitted successfully!');

        // Save name for dashboard
        localStorage.setItem('userName', fullname);

        alert('Account created successfully!');
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    }
});

// Helper function to validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Helper function to show error
function showError(inputId, message) {
    const input = document.getElementById(inputId);
    input.style.borderColor = '#EF4444';

    // Remove existing error message if any
    const existingError = input.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Create and append error message
    const errorDiv = document.createElement('small');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#EF4444';
    errorDiv.style.fontSize = '12px';
    errorDiv.style.marginTop = '4px';
    errorDiv.style.display = 'block';
    errorDiv.textContent = message;
    input.parentElement.appendChild(errorDiv);
}

// Helper function to clear all errors
function clearErrors() {
    document.querySelectorAll('input').forEach(input => {
        input.style.borderColor = '#d1c9de';
    });

    document.querySelectorAll('.error-message').forEach(error => {
        error.remove();
    });
}

// Clear error on input
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', function () {
        this.style.borderColor = '#d1c9de';
        const errorMessage = this.parentElement.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    });
});

// Social login buttons
document.querySelector('.social-btn.google').addEventListener('click', function () {
    console.log('Google sign in clicked');
    alert('Google Sign In - This would redirect to Google OAuth');
});

document.querySelector('.social-btn.facebook').addEventListener('click', function () {
    console.log('Facebook sign in clicked');
    alert('Facebook Sign In - This would redirect to Facebook OAuth');
});
