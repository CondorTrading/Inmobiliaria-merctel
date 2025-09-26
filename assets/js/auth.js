// Authentication JavaScript for Inmobiliaria Merctel

// Global variables
let currentUser = null;

// Initialize authentication
document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
    setupEventListeners();
});

// Initialize authentication
function initializeAuth() {
    // Check if user is already logged in
    const userData = localStorage.getItem('currentUser') || 
                    localStorage.getItem('currentAgent') || 
                    localStorage.getItem('currentAdmin');
    
    if (userData) {
        const user = JSON.parse(userData);
        redirectToDashboard(user.role);
        return;
    }
    
    // Initialize password strength checker for registration
    if (document.getElementById('password')) {
        setupPasswordStrengthChecker();
    }
    
    // Initialize password confirmation checker for registration
    if (document.getElementById('confirm-password')) {
        setupPasswordConfirmationChecker();
    }
}

// Setup event listeners
function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Registration form
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegistration);
    }
    
    // Password toggle
    const togglePasswordBtn = document.getElementById('toggle-password');
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', togglePasswordVisibility);
    }
    
    // Demo account buttons
    const demoAccountBtns = document.querySelectorAll('.demo-account-btn');
    demoAccountBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const email = this.getAttribute('data-email');
            const password = this.getAttribute('data-password');
            const role = this.getAttribute('data-role');
            
            document.getElementById('email').value = email;
            document.getElementById('password').value = password;
            
            // Auto-login with demo account
            loginWithCredentials(email, password, role);
        });
    });
    
    // Modal close buttons
    const closeErrorModalBtn = document.getElementById('close-error-modal');
    if (closeErrorModalBtn) {
        closeErrorModalBtn.addEventListener('click', closeErrorModal);
    }
    
    const goToLoginBtn = document.getElementById('go-to-login');
    if (goToLoginBtn) {
        goToLoginBtn.addEventListener('click', function() {
            window.location.href = 'login.html';
        });
    }
}

// Setup password strength checker
function setupPasswordStrengthChecker() {
    const passwordInput = document.getElementById('password');
    const strengthIndicator = document.getElementById('password-strength');
    
    if (!passwordInput || !strengthIndicator) return;
    
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strength = calculatePasswordStrength(password);
        updatePasswordStrengthIndicator(strength);
    });
}

// Setup password confirmation checker
function setupPasswordConfirmationChecker() {
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const matchIndicator = document.getElementById('password-match');
    
    if (!passwordInput || !confirmPasswordInput || !matchIndicator) return;
    
    confirmPasswordInput.addEventListener('input', function() {
        const password = passwordInput.value;
        const confirmPassword = this.value;
        
        if (confirmPassword === '') {
            matchIndicator.textContent = '';
            matchIndicator.className = 'mt-1 text-xs';
            return;
        }
        
        if (password === confirmPassword) {
            matchIndicator.textContent = '✓ Las contraseñas coinciden';
            matchIndicator.className = 'mt-1 text-xs text-green-600';
        } else {
            matchIndicator.textContent = '✗ Las contraseñas no coinciden';
            matchIndicator.className = 'mt-1 text-xs text-red-600';
        }
    });
}

// Handle login form submission
function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const rememberMe = formData.get('remember-me');
    
    // Validate inputs
    if (!email || !password) {
        showError('Por favor complete todos los campos.');
        return;
    }
    
    // Show loading
    showLoading();
    
    // Simulate API call
    setTimeout(() => {
        const user = authenticateUser(email, password);
        
        hideLoading();
        
        if (user) {
            // Save user data
            if (rememberMe) {
                localStorage.setItem('rememberMe', 'true');
            }
            
            saveUserData(user);
            redirectToDashboard(user.role);
        } else {
            showError('Las credenciales proporcionadas no son válidas.');
        }
    }, 1500);
}

// Handle registration form submission
function handleRegistration(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const userData = Object.fromEntries(formData);
    
    // Validate inputs
    if (!validateRegistrationData(userData)) {
        return;
    }
    
    // Show loading
    showLoading();
    
    // Simulate API call
    setTimeout(() => {
        hideLoading();
        
        // Create new agent account
        const newAgent = createAgentAccount(userData);
        
        if (newAgent) {
            showSuccessModal();
        } else {
            showError('Ha ocurrido un error al crear tu cuenta. Por favor intenta de nuevo.');
        }
    }, 2000);
}

// Authenticate user
function authenticateUser(email, password) {
    // Demo users database
    const users = [
        {
            id: 1,
            email: 'admin@inmobiliariaelite.es',
            password: 'admin123',
            role: 'admin',
            name: 'Administrador',
            avatar: 'https://via.placeholder.com/40x40/3b82f6/ffffff?text=A'
        },
        {
            id: 2,
            email: 'juan.perez@inmobiliariaelite.es',
            password: 'agent123',
            role: 'agent',
            name: 'Juan Pérez',
            avatar: 'https://via.placeholder.com/40x40/3b82f6/ffffff?text=JP',
            phone: '+1 809 123 4567',
            license: {
                type: 'intermediate',
                expiry: '2024-12-31',
                propertiesRemaining: 7
            }
        },
        {
            id: 3,
            email: 'maria.garcia@inmobiliariaelite.es',
            password: 'agent123',
            role: 'agent',
            name: 'María García',
            avatar: 'https://via.placeholder.com/40x40/10b981/ffffff?text=MG',
            phone: '+1 809 234 5678',
            license: {
                type: 'advanced',
                expiry: '2024-12-31',
                propertiesRemaining: 32
            }
        }
    ];
    
    return users.find(user => user.email === email && user.password === password);
}

// Create agent account
function createAgentAccount(userData) {
    // Simulate account creation
    const newAgent = {
        id: Date.now(),
        email: userData.email,
        password: userData.password,
        role: 'agent',
        name: `${userData.firstName} ${userData.lastName}`,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        birthdate: userData.birthdate,
        address: userData.address,
        experience: userData.experience,
        specialization: Array.from(document.querySelectorAll('input[name="specialization"]:checked')).map(cb => cb.value),
        bio: userData.bio,
        avatar: 'https://via.placeholder.com/40x40/3b82f6/ffffff?text=' + userData.firstName.charAt(0).toUpperCase(),
        license: {
            type: 'basic',
            expiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            propertiesRemaining: 3
        },
        createdAt: new Date().toISOString()
    };
    
    // Save to localStorage (in real app, save to server)
    const agents = JSON.parse(localStorage.getItem('registeredAgents') || '[]');
    agents.push(newAgent);
    localStorage.setItem('registeredAgents', JSON.stringify(agents));
    
    return newAgent;
}

// Validate registration data
function validateRegistrationData(userData) {
    // Check required fields
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'birthdate', 'address', 'password', 'confirmPassword'];
    
    for (const field of requiredFields) {
        if (!userData[field]) {
            showError(`El campo ${field} es requerido.`);
            return false;
        }
    }
    
    // Check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userData.email)) {
        showError('Por favor ingrese un email válido.');
        return false;
    }
    
    // Check password match
    if (userData.password !== userData.confirmPassword) {
        showError('Las contraseñas no coinciden.');
        return false;
    }
    
    // Check password strength
    if (userData.password.length < 8) {
        showError('La contraseña debe tener al menos 8 caracteres.');
        return false;
    }
    
    // Check terms acceptance
    if (!userData.terms) {
        showError('Debe aceptar los términos y condiciones.');
        return false;
    }
    
    // Check if email already exists
    const existingAgents = JSON.parse(localStorage.getItem('registeredAgents') || '[]');
    if (existingAgents.find(agent => agent.email === userData.email)) {
        showError('Este email ya está registrado.');
        return false;
    }
    
    return true;
}

// Login with credentials
function loginWithCredentials(email, password, role) {
    showLoading();
    
    setTimeout(() => {
        const user = authenticateUser(email, password);
        
        hideLoading();
        
        if (user) {
            saveUserData(user);
            redirectToDashboard(user.role);
        } else {
            showError('Las credenciales proporcionadas no son válidas.');
        }
    }, 1000);
}

// Save user data
function saveUserData(user) {
    const userKey = user.role === 'admin' ? 'currentAdmin' : 'currentAgent';
    localStorage.setItem(userKey, JSON.stringify(user));
    localStorage.setItem('currentUser', JSON.stringify(user));
}

// Redirect to dashboard based on role
function redirectToDashboard(role) {
    switch (role) {
        case 'admin':
            window.location.href = 'admin/index.html';
            break;
        case 'agent':
            window.location.href = 'dashboard.html';
            break;
        default:
            window.location.href = 'index.html';
    }
}

// Toggle password visibility
function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.getElementById('toggle-password');
    const icon = toggleBtn.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Calculate password strength
function calculatePasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    return strength;
}

// Update password strength indicator
function updatePasswordStrengthIndicator(strength) {
    const strengthIndicator = document.getElementById('password-strength');
    if (!strengthIndicator) return;
    
    const bars = strengthIndicator.querySelectorAll('div > div');
    const text = strengthIndicator.querySelector('p');
    
    // Reset all bars
    bars.forEach(bar => {
        bar.className = 'h-1 w-1/4 bg-gray-200 rounded';
    });
    
    // Update bars based on strength
    const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500'];
    const labels = ['Muy débil', 'Débil', 'Regular', 'Fuerte', 'Muy fuerte'];
    
    for (let i = 0; i < strength; i++) {
        bars[i].className = `h-1 w-1/4 ${colors[i]} rounded`;
    }
    
    if (strength > 0) {
        text.textContent = `Fuerza: ${labels[strength - 1]}`;
        text.className = 'text-xs mt-1 text-gray-600';
    } else {
        text.textContent = 'La contraseña debe tener al menos 8 caracteres';
        text.className = 'text-xs mt-1 text-gray-500';
    }
}

// Show loading overlay
function showLoading() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.classList.remove('hidden');
    }
}

// Hide loading overlay
function hideLoading() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.classList.add('hidden');
    }
}

// Show error modal
function showError(message) {
    const errorModal = document.getElementById('error-modal');
    const errorMessage = document.getElementById('error-message');
    
    if (errorModal && errorMessage) {
        errorMessage.textContent = message;
        errorModal.classList.remove('hidden');
    }
}

// Close error modal
function closeErrorModal() {
    const errorModal = document.getElementById('error-modal');
    if (errorModal) {
        errorModal.classList.add('hidden');
    }
}

// Show success modal
function showSuccessModal() {
    const successModal = document.getElementById('success-modal');
    if (successModal) {
        successModal.classList.remove('hidden');
    }
}

// Logout function (can be called from anywhere)
function logout() {
    // Clear all user data
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentAgent');
    localStorage.removeItem('currentAdmin');
    localStorage.removeItem('rememberMe');
    
    // Redirect to login
    window.location.href = 'login.html';
}

// Check authentication status
function checkAuthStatus() {
    const userData = localStorage.getItem('currentUser') || 
                    localStorage.getItem('currentAgent') || 
                    localStorage.getItem('currentAdmin');
    
    if (userData) {
        const user = JSON.parse(userData);
        return user;
    }
    
    return null;
}

// Require authentication (middleware function)
function requireAuth(requiredRole = null) {
    const user = checkAuthStatus();
    
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    
    if (requiredRole && user.role !== requiredRole) {
        window.location.href = 'index.html';
        return false;
    }
    
    return user;
}

// Export functions for global access
window.Auth = {
    logout,
    checkAuthStatus,
    requireAuth
};


