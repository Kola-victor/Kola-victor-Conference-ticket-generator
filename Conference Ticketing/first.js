// Select form elements
const form = document.querySelector('.form-block'); // Updated to select the form-block div
const fileInput = document.querySelector('.file-input'); // File input for avatar upload
const nameInput = document.querySelector('#name'); // Full Name input
const emailInput = document.querySelector('#email'); // Email input
const usernameInput = document.querySelector('#username'); // GitHub Username input
const submitButton = document.querySelector('.submit'); // Submit button
const dropZone = document.querySelector('.drop-zone'); // Drop zone for file upload

// Validation messages
const errorMessages = {
  name: 'Full Name is required.',
  email: 'Please enter a valid email address.',
  username: 'GitHub Username is required.',
  file: 'Please upload a valid image file (JPG or PNG, max size: 500KB).',
};

// Helper function to show error messages
function showError(input, message) {
  const errorElement = document.createElement('p'); // Create a paragraph for the error
  errorElement.classList.add('error-message'); // Add a class for styling
  errorElement.textContent = message; // Set the error message
  input.parentElement.appendChild(errorElement); // Append the error message to the input wrapper
  input.setAttribute('aria-invalid', 'true'); // Set ARIA attribute for screen readers
}

// Helper function to clear error messages
function clearErrors() {
  const errorMessages = document.querySelectorAll('.error-message'); // Select all error messages
  errorMessages.forEach((error) => error.remove()); // Remove each error message
  const inputs = document.querySelectorAll('.text-input'); // Select all inputs
  inputs.forEach((input) => input.removeAttribute('aria-invalid')); // Remove ARIA invalid attribute
}

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email validation regex
  return emailRegex.test(email); // Test the email against the regex
}

// Validate file upload
function isValidFile(file) {
  const validTypes = ['image/jpeg', 'image/png']; // Allowed file types
  const maxSize = 500 * 1024; // Max size in bytes (500KB)
  return file && validTypes.includes(file.type) && file.size <= maxSize; // Check file type and size
}

// Handle form submission
submitButton.addEventListener('click', () => {
  clearErrors(); // Clear any previous error messages

  const name = nameInput.value.trim(); // Get the Full Name input value
  const email = emailInput.value.trim(); // Get the Email input value
  const username = usernameInput.value.trim(); // Get the GitHub Username input value
  const file = fileInput.files[0]; // Get the uploaded file

  let isValid = true; // Flag to track form validity

  // Validate Full Name
  if (!name) {
    showError(nameInput, errorMessages.name);
    isValid = false;
  }

  // Validate Email
  if (!email || !isValidEmail(email)) {
    showError(emailInput, errorMessages.email);
    isValid = false;
  }

  // Validate GitHub Username
  if (!username) {
    showError(usernameInput, errorMessages.username);
    isValid = false;
  }

  // Validate File Upload
  if (!isValidFile(file)) {
    showError(fileInput, errorMessages.file);
    isValid = false;
  }

  // If the form is valid, store data and redirect
  if (isValid) {
    const reader = new FileReader();
    reader.onload = () => {
      localStorage.setItem('userData', JSON.stringify({
        name,
        email,
        username,
        avatar: reader.result, // Store the image as a base64 string
      }));

      // Redirect to the ticket page
      window.location.href = 'ticket.html';
    };
    reader.readAsDataURL(file); // Convert the file to a base64 string
  }
});

// Handle file drag-and-drop
dropZone.addEventListener('dragover', (event) => {
  event.preventDefault(); // Prevent default behavior
  dropZone.classList.add('drag-over'); // Add a class for styling
});

dropZone.addEventListener('dragleave', () => {
  dropZone.classList.remove('drag-over'); // Remove the class when dragging leaves
});

dropZone.addEventListener('drop', (event) => {
  event.preventDefault(); // Prevent default behavior
  dropZone.classList.remove('drag-over'); // Remove the class
  const file = event.dataTransfer.files[0]; // Get the dropped file
  fileInput.files = event.dataTransfer.files; // Assign the file to the file input
});