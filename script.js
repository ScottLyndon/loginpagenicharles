document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const loginBtn = document.querySelector('.login-btn');

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }

    // Validate password length
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long', 'error');
        return;
    }

    // Disable button during submission
    loginBtn.disabled = true;
    loginBtn.textContent = 'Logging in...';

    // Simulate API call
    setTimeout(() => {
        // Mock authentication (for demo purposes)
        if (email && password) {
            showMessage('Login successful! Redirecting...', 'success');
            
            // Store remember me preference
            if (document.getElementById('rememberMe').checked) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }

            // Simulate redirect after 2 seconds
            setTimeout(() => {
                alert('Welcome, ' + email + '!');
                // In a real application, you would redirect to the dashboard
                // window.location.href = '/dashboard';
            }, 2000);
        }

        // Re-enable button
        loginBtn.disabled = false;
        loginBtn.textContent = 'Login';
    }, 1500);
});

function showMessage(message, type) {
    let messageDiv = document.querySelector('.message');
    
    if (!messageDiv) {
        messageDiv = document.createElement('div');
        messageDiv.className = 'message';
        document.querySelector('.login-box').insertBefore(messageDiv, document.querySelector('form'));
    }

    messageDiv.textContent = message;
    messageDiv.className = 'message ' + type;
    messageDiv.style.display = 'block';

    // Auto-hide error messages after 4 seconds
    if (type === 'error') {
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 4000);
    }
}

// Load remembered email on page load
window.addEventListener('load', function() {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        document.getElementById('email').value = rememberedEmail;
        document.getElementById('rememberMe').checked = true;
    }
});
