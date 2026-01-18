const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const submitBtn = document.getElementById('submitBtn');
const form = document.getElementById('registrationForm');
// Error Message Elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const state = {
    name: false,
    email: false,
    password: false
};
// 3. Validation Functions
// Simple email regex for validation
const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
};
// Function to show/hide error messages
const toggleError = (element, show) => {
    if (show) {
        element.classList.remove('hidden');
    } else {
        element.classList.add('hidden');
    }
}
// Function to enable/disable the submit button
const updateSubmitButton = () => {
    if (state.name && state.email && state.password) {
        // Enable Button
        submitBtn.disabled = false;
        submitBtn.classList.remove('bg-gray-400', 'cursor-not-allowed');
        submitBtn.classList.add('bg-blue-600', 'hover:bg-indigo-700');
    } else {
        // Disable Button
        submitBtn.disabled = true;
        submitBtn.classList.add('bg-gray-400', 'cursor-not-allowed');
        submitBtn.classList.remove('bg-blue-600', 'hover:bg-indigo-700');
    }
};
// Validate Name
nameInput.addEventListener('input', (e) => {
    const value = e.target.value.trim();
    state.name = value.length > 0;
    // Show error if empty
    toggleError(nameError, !state.name);
    updateSubmitButton();
});
// Validate Email
emailInput.addEventListener('input', (e) => {
    const value = e.target.value.trim();
    state.email = isValidEmail(value);
    // Show error if invalid AND user has typed something
    if (value.length > 0 && !state.email) {
        toggleError(emailError, true);
    } else {
        toggleError(emailError, false);
    }
    updateSubmitButton();
});
// Validate Password
passwordInput.addEventListener('input', (e) => {
    const value = e.target.value;
    state.password = value.length >= 6;
    // Show error if too short AND user has typed something
    if (value.length > 0 && !state.password) {
        toggleError(passwordError, true);
    } else {
        toggleError(passwordError, false);
    }

    updateSubmitButton();
});
// 5. Handle Form Submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Final check before processing
    if (state.name && state.email && state.password) {
        alert('Form Submitted Successfully!');
        // Here you would usually send data to a backend
        form.reset();
        // Reset state and button after submission
        state.name = false;
        state.email = false;
        state.password = false;
        updateSubmitButton();
    }
});