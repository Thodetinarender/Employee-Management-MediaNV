document.addEventListener('DOMContentLoaded', initializeAuth);

function initializeAuth() {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  if (loginForm) {
    loginForm.addEventListener('submit', handleLoginSubmit);
  }

  if (signupForm) {
    signupForm.addEventListener('submit', handleSignupSubmit);
  }
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!email || !password) {
    showError('loginMessage', 'Please fill all fields');
    return;
  }

  await submitLogin({ email, password });
}

async function submitLogin(credentials) {
  const submitBtn = document.querySelector('#loginForm button[type="submit"]');
  submitBtn.disabled = true;

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('userRole', data.user.role);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      const url = data.user.role === 'admin' ? '/admin/employee-management' : '/employees';
      window.history.replaceState(null, '', url);
      window.location.href = url;
    } else {
      showError('loginMessage', data.message || 'Login failed');
      submitBtn.disabled = false;
    }
  } catch (error) {
    showError('loginMessage', 'Error');
    submitBtn.disabled = false;
  }
}

async function handleSignupSubmit(e) {
  e.preventDefault();

  const formData = {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    email: document.getElementById('signupEmail').value.trim(),
    password: document.getElementById('signupPassword').value,
    confirmPassword: document.getElementById('confirmPassword').value
  };

  if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
    showError('signupMessage', 'Fill all fields');
    return;
  }

  if (formData.password !== formData.confirmPassword) {
    showError('signupMessage', 'Passwords do not match');
    return;
  }

  await submitSignup(formData);
}

async function submitSignup(userData) {
  const submitBtn = document.querySelector('#signupForm button[type="submit"]');
  submitBtn.disabled = true;

  try {
    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        password: userData.password
      })
    });

    const data = await response.json();

    if (response.ok) {
      window.history.replaceState(null, '', '/login');
      window.location.href = '/login';
    } else {
      showError('signupMessage', data.message || 'Signup failed');
      submitBtn.disabled = false;
    }
  } catch (error) {
    showError('signupMessage', 'Error');
    submitBtn.disabled = false;
  }
}

function togglePasswordVisibility(fieldId, btn) {
  const field = document.getElementById(fieldId);
  const icon = btn.querySelector('.eye-icon');

  if (field.type === 'password') {
    field.type = 'text';
    icon.textContent = '🙈';
  } else {
    field.type = 'password';
    icon.textContent = '👁️';
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(elementId, message) {
  showMessage(elementId, message, 'error');
}

function showSuccess(elementId, message) {
  showMessage(elementId, message, 'success');
}

function showMessage(elementId, message, type) {
  const el = document.getElementById(elementId);
  el.textContent = message;
  el.className = `message ${type}`;
  setTimeout(() => {
    el.className = 'message';
  }, 5000);
}
// Authentication & Authorization Functions
function getAuthToken() {
  return localStorage.getItem('authToken');
}

function getUserRole() {
  return localStorage.getItem('userRole');
}

function getUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

function isLoggedIn() {
  return !!getAuthToken();
}

function isAdmin() {
  return getUserRole() === 'admin';
}

function isUser() {
  return getUserRole() === 'user';
}

function logout() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userRole');
  localStorage.removeItem('user');
  window.location.href = '/login';
}

// Check access to protected pages
function checkPageAccess() {
  const currentPath = window.location.pathname;
  const token = getAuthToken();

  if (!token) {
    if (currentPath !== '/login' && currentPath !== '/signup' && currentPath !== '/') {
      window.location.href = '/login';
    }
    return;
  }

  if (currentPath === '/admin/employee-management' && !isAdmin()) {
    window.location.href = '/employees';
  }
}