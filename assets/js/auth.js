document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Reset errors
        emailError.textContent = '';
        passwordError.textContent = '';

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        let isValid = true;

        // Email Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            emailError.textContent = 'Email is required.';
            isValid = false;
        } else if (!emailRegex.test(email)) {
            emailError.textContent = 'Please enter a valid email address.';
            isValid = false;
        }

        // Strong Password Validation
        // Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
        const isLongEnough = password.length >= 8;

        if (!password) {
            passwordError.textContent = 'Password is required.';
            isValid = false;
        } else if (!isLongEnough || !hasUpperCase || !hasLowerCase || !hasNumber || !hasSpecialChar) {
            passwordError.textContent = 'Password must meet all strength requirements.';
            isValid = false;
        }

        if (isValid) {
            // Save dummy user session
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('userEmail', email);

            // Redirect to Quiz
            window.location.href = 'quiz.html';
        }
    });

    // Real-time validation clear on input
    emailInput.addEventListener('input', () => emailError.textContent = '');
    passwordInput.addEventListener('input', () => passwordError.textContent = '');
});
