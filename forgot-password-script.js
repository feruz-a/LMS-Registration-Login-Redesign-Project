// Form Validation
document.getElementById('forgotPasswordForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();

    // Clear previous error states
    clearErrors();

    let isValid = true;

    // Validate email
    if (email === '') {
        showError('email', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('email', 'Please enter a valid email');
        isValid = false;
    }

    if (isValid) {
        // Form is valid, you can submit the data here
        console.log('Password reset requested for:', email);
        alert('Password reset link has been sent to your email address!');
        // Here you would typically send the data to your backend
        // this.submit();

        // Optionally redirect to login page after a delay
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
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
