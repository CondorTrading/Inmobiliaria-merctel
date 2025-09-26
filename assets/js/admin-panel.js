// Admin Panel JavaScript for Inmobiliaria Merctel

// Global variables
let currentAdminUser = null;
let adminUsers = [];

// Initialize admin panel
document.addEventListener('DOMContentLoaded', function() {
    initializeAdminPanel();
    setupEventListeners();
    loadAdminUsers();
});

// Initialize admin panel
function initializeAdminPanel() {
    console.log('initializeAdminPanel called');
    // Clear any existing session data to prevent conflicts
    localStorage.removeItem('currentAdminUser');
    localStorage.removeItem('userSession');
    sessionStorage.removeItem('userSession');
    console.log('Cleared existing session data');
    
    // Check if admin is already logged in
    const adminData = localStorage.getItem('currentAdminUser');
    if (adminData) {
        console.log('Found existing admin data:', adminData);
        try {
            const sessionData = JSON.parse(adminData);
            currentAdminUser = sessionData.user || sessionData; // Handle both formats
            
            // Check if session is still valid (24 hours)
            const loginTime = new Date(sessionData.loginTime || sessionData.lastLogin);
            const now = new Date();
            const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
            
            if (hoursDiff < 24) {
                console.log('Session is valid, showing admin panel');
                showAdminPanel();
                showSuccessMessage(`Sesión restaurada. Bienvenido de nuevo, ${currentAdminUser.name}`);
            } else {
                console.log('Session expired');
                // Session expired
                localStorage.removeItem('currentAdminUser');
                showError('Tu sesión ha expirado. Por favor inicia sesión nuevamente.');
            }
        } catch (error) {
            console.error('Error parsing admin data:', error);
            localStorage.removeItem('currentAdminUser');
        }
    } else {
        console.log('No existing admin data found');
    }
}

// Setup event listeners
function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('admin-login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleAdminLogin);
    }
    
    // Toggle password visibility
    const togglePasswordBtn = document.getElementById('toggle-password');
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', function() {
            const passwordInput = document.getElementById('admin-password');
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    }
    
    // Demo login buttons
    const demoLoginBtns = document.querySelectorAll('.demo-login-btn');
    demoLoginBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const username = this.getAttribute('data-username');
            const password = this.getAttribute('data-password');
            
            document.getElementById('admin-username').value = username;
            document.getElementById('admin-password').value = password;
            
            // Auto-login
            loginAdmin(username, password);
        });
    });
    
    // Logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logoutAdmin);
    }
    
    // Enter key on form fields
    const usernameInput = document.getElementById('admin-username');
    const passwordInput = document.getElementById('admin-password');
    
    if (usernameInput) {
        usernameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                passwordInput.focus();
            }
        });
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                document.getElementById('admin-login-form').dispatchEvent(new Event('submit'));
            }
        });
    }
}

// Load admin users
function loadAdminUsers() {
    // Default admin users
    adminUsers = [
        {
            id: 1,
            username: 'admin',
            password: 'admin123',
            name: 'Administrador Principal',
            role: 'super_admin',
            permissions: ['all'],
            lastLogin: null,
            avatar: 'https://via.placeholder.com/40x40/3b82f6/ffffff?text=A'
        },
        {
            id: 2,
            username: 'supervisor',
            password: 'super123',
            name: 'Supervisor General',
            role: 'supervisor',
            permissions: ['properties', 'agents', 'clients', 'visits'],
            lastLogin: null,
            avatar: 'https://via.placeholder.com/40x40/10b981/ffffff?text=S'
        },
        {
            id: 3,
            username: 'manager',
            password: 'manager123',
            name: 'Gerente de Ventas',
            role: 'manager',
            permissions: ['properties', 'agents', 'sales'],
            lastLogin: null,
            avatar: 'https://via.placeholder.com/40x40/f59e0b/ffffff?text=M'
        }
    ];
    
    // Save to localStorage
    localStorage.setItem('adminUsers', JSON.stringify(adminUsers));
}

// Handle admin login
function handleAdminLogin(e) {
    console.log('handleAdminLogin called');
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const username = formData.get('username').trim();
    const password = formData.get('password');
    const rememberMe = formData.get('rememberMe') === 'on';
    
    console.log('Form data:', { username, password, rememberMe });
    
    // Clear previous errors
    clearErrors();
    
    // Validation
    if (!username) {
        showFieldError('admin-username', 'El usuario es requerido');
        return;
    }
    
    if (!password) {
        showFieldError('admin-password', 'La contraseña es requerida');
        return;
    }
    
    if (username.length < 3) {
        showFieldError('admin-username', 'El usuario debe tener al menos 3 caracteres');
        return;
    }
    
    if (password.length < 6) {
        showFieldError('admin-password', 'La contraseña debe tener al menos 6 caracteres');
        return;
    }
    
    console.log('Validation passed, showing loading state');
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Verificando...';
    submitBtn.disabled = true;
    
    // Simulate network delay
    setTimeout(() => {
        console.log('About to call loginAdmin');
        loginAdmin(username, password, rememberMe);
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 1000);
}

// Login admin
function loginAdmin(username, password, rememberMe = false) {
    console.log('loginAdmin called with:', { username, password, rememberMe });
    const user = adminUsers.find(u => u.username === username && u.password === password);
    
    if (user) {
        console.log('User found:', user);
        // Update last login
        user.lastLogin = new Date().toISOString();
        localStorage.setItem('adminUsers', JSON.stringify(adminUsers));
        
        // Set current user
        currentAdminUser = user;
        console.log('Current admin user set:', currentAdminUser);
        
        // Set session data
        const sessionData = {
            user: user,
            loginTime: new Date().toISOString(),
            rememberMe: rememberMe
        };
        
        localStorage.setItem('currentAdminUser', JSON.stringify(sessionData));
        console.log('Session data saved to localStorage');
        
        // Show admin panel
        console.log('About to call showAdminPanel');
        showAdminPanel();
        
        // Show success message
        showSuccessMessage(`¡Bienvenido, ${user.name}!`);
        
        // Log successful login
        console.log(`Admin login successful: ${username} at ${new Date().toLocaleString()}`);
    } else {
        console.log('User not found or invalid credentials');
        showError('Credenciales incorrectas. Por favor verifique su usuario y contraseña.');
        
        // Log failed login attempt
        console.log(`Failed login attempt: ${username} at ${new Date().toLocaleString()}`);
    }
}

// Show admin panel
function showAdminPanel() {
    console.log('showAdminPanel called');
    const loginSection = document.getElementById('login-section');
    const adminPanel = document.getElementById('admin-panel');
    const currentUserSpan = document.getElementById('current-user');
    const messagesCard = document.getElementById('messages-card');
    
    console.log('Elements found:', { loginSection, adminPanel, currentUserSpan, messagesCard });
    
    if (loginSection) {
        loginSection.classList.add('hidden');
        console.log('Login section hidden');
    }
    
    if (adminPanel) {
        adminPanel.classList.remove('hidden');
        console.log('Admin panel shown');
    }
    
    if (currentUserSpan && currentAdminUser) {
        currentUserSpan.textContent = `Conectado como: ${currentAdminUser.name}`;
        console.log('User name set:', currentAdminUser.name);
    }
    
    // Show messages card only for admin
    if (messagesCard && currentAdminUser) {
        if (currentAdminUser.permissions.includes('all')) {
            messagesCard.style.display = 'block';
            console.log('Messages card shown for admin');
        } else {
            messagesCard.style.display = 'none';
            console.log('Messages card hidden for non-admin');
        }
    }
    
    // Initialize charts after a short delay to ensure DOM is ready
    setTimeout(() => {
        try {
            if (typeof loadSalesChart === 'function') {
                loadSalesChart();
                console.log('Sales chart loaded');
            } else {
                console.warn('loadSalesChart function not found');
            }
            if (typeof loadPropertyTypesChart === 'function') {
                loadPropertyTypesChart();
                console.log('Property types chart loaded');
            } else {
                console.warn('loadPropertyTypesChart function not found');
            }
        } catch (error) {
            console.error('Error initializing charts:', error);
        }
    }, 100);
}

// Logout admin
function logoutAdmin() {
    // Clear current user
    currentAdminUser = null;
    localStorage.removeItem('currentAdminUser');
    
    // Show login section
    const loginSection = document.getElementById('login-section');
    const adminPanel = document.getElementById('admin-panel');
    
    if (loginSection) {
        loginSection.classList.remove('hidden');
    }
    
    if (adminPanel) {
        adminPanel.classList.add('hidden');
    }
    
    // Clear form
    const loginForm = document.getElementById('admin-login-form');
    if (loginForm) {
        loginForm.reset();
    }
    
    showSuccessMessage('Sesión cerrada exitosamente.');
}

// Navigate to different sections
function navigateTo(url) {
    // Check permissions based on URL
    if (currentAdminUser) {
        const hasPermission = checkPermission(url);
        
        if (hasPermission) {
            window.location.href = url;
        } else {
            showError('No tienes permisos para acceder a esta sección.');
        }
    } else {
        window.location.href = url;
    }
}

// Check permission
function checkPermission(url) {
    if (!currentAdminUser) return false;
    
    // Super admin has access to everything
    if (currentAdminUser.permissions.includes('all')) {
        return true;
    }
    
    // Check specific permissions
    if (url.includes('admin/index.html')) {
        return currentAdminUser.permissions.includes('properties') || 
               currentAdminUser.permissions.includes('agents');
    }
    
    if (url.includes('dashboard.html')) {
        return currentAdminUser.permissions.includes('agents');
    }
    
    if (url.includes('propiedades.html')) {
        return currentAdminUser.permissions.includes('properties');
    }
    
    if (url.includes('users.html')) {
        return currentAdminUser.permissions.includes('agents') || 
               currentAdminUser.permissions.includes('all');
    }
    
    if (url.includes('mensajes.html')) {
        return currentAdminUser.permissions.includes('all');
    }
    
    // Public pages are always accessible
    if (url.includes('index.html')) {
        return true;
    }
    
    return false;
}

// Show success message
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 fade-in';
    successDiv.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-check-circle mr-2"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}

// Show error message
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 fade-in';
    errorDiv.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-exclamation-triangle mr-2"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 3000);
}

// Show field error
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.classList.add('border-red-500', 'focus:ring-red-500');
        field.classList.remove('border-gray-300', 'focus:ring-blue-500');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        
        // Add error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error text-red-600 text-sm mt-1';
        errorDiv.innerHTML = `<i class="fas fa-exclamation-circle mr-1"></i>${message}`;
        field.parentNode.appendChild(errorDiv);
    }
}

// Clear all errors
function clearErrors() {
    // Clear field errors
    document.querySelectorAll('.field-error').forEach(error => error.remove());
    
    // Reset field styles
    document.querySelectorAll('input').forEach(input => {
        input.classList.remove('border-red-500', 'focus:ring-red-500');
        input.classList.add('border-gray-300', 'focus:ring-blue-500');
    });
}

// Export functions for global access
window.AdminPanel = {
    navigateTo,
    logoutAdmin,
    showSuccessMessage,
    showError,
    showFieldError,
    clearErrors
};
