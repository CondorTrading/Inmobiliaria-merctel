// Users Management JavaScript
let users = [];
let currentUser = null;
let editingUserId = null;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadUsers();
    loadCurrentUser();
    setupEventListeners();
    updateStats();
});

// Load users from localStorage
function loadUsers() {
    const savedUsers = localStorage.getItem('inmobiliariaUsers');
    if (savedUsers) {
        users = JSON.parse(savedUsers);
    } else {
        // Initialize with default admin user
        users = [
            {
                id: 1,
                username: 'admin',
                password: 'admin123',
                fullname: 'Administrador Principal',
                email: 'admin@inmobiliaria.com',
                role: 'admin',
                phone: '809-555-0123',
                created_at: new Date().toISOString()
            }
        ];
        localStorage.setItem('inmobiliariaUsers', JSON.stringify(users));
    }
    renderUsersTable();
}

// Load current user from session
function loadCurrentUser() {
    const currentUserData = localStorage.getItem('currentAdminUser');
    if (currentUserData) {
        currentUser = JSON.parse(currentUserData);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Modal controls
    document.getElementById('add-user-btn').addEventListener('click', openAddUserModal);
    document.getElementById('close-modal').addEventListener('click', closeModal);
    document.getElementById('cancel-btn').addEventListener('click', closeModal);
    
    // Password change modal
    document.getElementById('change-password-btn').addEventListener('click', openChangePasswordModal);
    document.getElementById('close-password-modal').addEventListener('click', closeChangePasswordModal);
    document.getElementById('cancel-password-btn').addEventListener('click', closeChangePasswordModal);
    
    // Form submissions
    document.getElementById('user-form').addEventListener('submit', handleUserSubmit);
    document.getElementById('change-password-form').addEventListener('submit', handlePasswordChange);
    
    // Search and filters
    document.getElementById('search-input').addEventListener('input', filterUsers);
    document.getElementById('role-filter').addEventListener('change', filterUsers);
    document.getElementById('clear-filters').addEventListener('click', clearFilters);
    
    // Close modals when clicking outside
    document.getElementById('user-modal').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });
    
    document.getElementById('change-password-modal').addEventListener('click', function(e) {
        if (e.target === this) closeChangePasswordModal();
    });
}

// Render users table
function renderUsersTable(filteredUsers = null) {
    const tbody = document.getElementById('users-table-body');
    const usersToRender = filteredUsers || users;
    
    if (usersToRender.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="px-6 py-4 text-center text-gray-500">
                    <i class="fas fa-users text-4xl mb-2 block"></i>
                    No se encontraron usuarios
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = usersToRender.map(user => `
        <tr class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                    <div class="flex-shrink-0 h-10 w-10">
                        <div class="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <i class="fas fa-user text-blue-600"></i>
                        </div>
                    </div>
                    <div class="ml-4">
                        <div class="text-sm font-medium text-gray-900">${user.username}</div>
                    </div>
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${user.fullname}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${user.email}</td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleBadgeClass(user.role)}">
                    ${getRoleDisplayName(user.role)}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${user.phone || 'N/A'}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                ${new Date(user.created_at).toLocaleDateString()}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div class="flex space-x-2">
                    <button onclick="editUser(${user.id})" class="text-blue-600 hover:text-blue-900">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteUser(${user.id})" class="text-red-600 hover:text-red-900">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Get role badge class
function getRoleBadgeClass(role) {
    const classes = {
        'admin': 'bg-red-100 text-red-800',
        'supervisor': 'bg-purple-100 text-purple-800',
        'manager': 'bg-yellow-100 text-yellow-800',
        'agent': 'bg-green-100 text-green-800'
    };
    return classes[role] || 'bg-gray-100 text-gray-800';
}

// Get role display name
function getRoleDisplayName(role) {
    const names = {
        'admin': 'Administrador',
        'supervisor': 'Supervisor',
        'manager': 'Gerente',
        'agent': 'Agente'
    };
    return names[role] || role;
}

// Update statistics
function updateStats() {
    const totalUsers = users.length;
    const adminUsers = users.filter(u => u.role === 'admin').length;
    const agentUsers = users.filter(u => u.role === 'agent').length;
    const otherUsers = totalUsers - adminUsers - agentUsers;
    
    document.getElementById('total-users').textContent = totalUsers;
    document.getElementById('admin-users').textContent = adminUsers;
    document.getElementById('agent-users').textContent = agentUsers;
    document.getElementById('other-users').textContent = otherUsers;
}

// Open add user modal
function openAddUserModal() {
    editingUserId = null;
    document.getElementById('modal-title').textContent = 'Nuevo Usuario';
    document.getElementById('user-form').reset();
    
    // Reset photo preview
    const photoPreview = document.getElementById('photo-preview');
    photoPreview.innerHTML = '<i class="fas fa-user text-gray-400 text-xl"></i>';
    
    document.getElementById('user-modal').classList.remove('hidden');
}

// Close modal
function closeModal() {
    document.getElementById('user-modal').classList.add('hidden');
    document.getElementById('user-form').reset();
    
    // Reset photo preview
    const photoPreview = document.getElementById('photo-preview');
    photoPreview.innerHTML = '<i class="fas fa-user text-gray-400 text-xl"></i>';
    
    editingUserId = null;
}

// Edit user
function editUser(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    editingUserId = userId;
    document.getElementById('modal-title').textContent = 'Editar Usuario';
    
    // Fill form with user data
    document.getElementById('username').value = user.username;
    document.getElementById('password').value = user.password;
    document.getElementById('confirm-password').value = user.password;
    document.getElementById('fullname').value = user.fullname;
    document.getElementById('email').value = user.email;
    document.getElementById('role').value = user.role;
    document.getElementById('phone').value = user.phone || '';
    
    // Load user photo
    const photoPreview = document.getElementById('photo-preview');
    if (user.photo) {
        photoPreview.innerHTML = `<img src="${user.photo}" alt="Preview" class="w-full h-full object-cover">`;
    } else {
        photoPreview.innerHTML = '<i class="fas fa-user text-gray-400 text-xl"></i>';
    }
    
    // Clear file input
    document.getElementById('photo').value = '';
    
    document.getElementById('user-modal').classList.remove('hidden');
}

// Delete user
function deleteUser(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    // Prevent deleting the main admin user
    if (user.username === 'admin') {
        showMessage('No se puede eliminar el usuario administrador principal', 'error');
        return;
    }
    
    if (confirm(`¿Estás seguro de que quieres eliminar al usuario "${user.fullname}"?`)) {
        users = users.filter(u => u.id !== userId);
        localStorage.setItem('inmobiliariaUsers', JSON.stringify(users));
        renderUsersTable();
        updateStats();
        showMessage('Usuario eliminado exitosamente', 'success');
    }
}

// Handle user form submission
function handleUserSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const userData = {
        username: formData.get('username'),
        password: formData.get('password'),
        confirm_password: formData.get('confirm_password'),
        fullname: formData.get('fullname'),
        email: formData.get('email'),
        role: formData.get('role'),
        phone: formData.get('phone') || '',
        photo: null
    };
    
    // Handle photo upload
    const photoFile = formData.get('photo');
    if (photoFile && photoFile.size > 0) {
        // Convert file to base64
        const reader = new FileReader();
        reader.onload = function(e) {
            userData.photo = e.target.result;
            processUserData(userData);
        };
        reader.readAsDataURL(photoFile);
    } else {
        processUserData(userData);
    }
}

// Process user data after photo is handled
function processUserData(userData) {
    // Validation
    if (!userData.username || !userData.password || !userData.fullname || !userData.email || !userData.role) {
        showMessage('Por favor complete todos los campos requeridos', 'error');
        return;
    }
    
    if (userData.password.length < 6) {
        showMessage('La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }
    
    if (userData.password !== userData.confirm_password) {
        showMessage('Las contraseñas no coinciden', 'error');
        return;
    }
    
    // Check if username already exists (for new users or when changing username)
    const existingUser = users.find(u => u.username === userData.username && u.id !== editingUserId);
    if (existingUser) {
        showMessage('El nombre de usuario ya existe', 'error');
        return;
    }
    
    if (editingUserId) {
        // Update existing user
        const userIndex = users.findIndex(u => u.id === editingUserId);
        if (userIndex !== -1) {
            users[userIndex] = {
                ...users[userIndex],
                username: userData.username,
                password: userData.password,
                fullname: userData.fullname,
                email: userData.email,
                role: userData.role,
                phone: userData.phone,
                photo: userData.photo || users[userIndex].photo, // Keep existing photo if no new one
                updated_at: new Date().toISOString()
            };
            showMessage('Usuario actualizado exitosamente', 'success');
        }
    } else {
        // Create new user
        const newUser = {
            id: Date.now(),
            username: userData.username,
            password: userData.password,
            fullname: userData.fullname,
            email: userData.email,
            role: userData.role,
            phone: userData.phone,
            photo: userData.photo,
            created_at: new Date().toISOString()
        };
        users.push(newUser);
        showMessage('Usuario creado exitosamente', 'success');
    }
    
    localStorage.setItem('inmobiliariaUsers', JSON.stringify(users));
    renderUsersTable();
    updateStats();
    closeModal();
}

// Open change password modal
function openChangePasswordModal() {
    if (!currentUser) {
        showMessage('No se pudo identificar el usuario actual', 'error');
        return;
    }
    
    document.getElementById('change-password-form').reset();
    document.getElementById('change-password-modal').classList.remove('hidden');
}

// Close change password modal
function closeChangePasswordModal() {
    document.getElementById('change-password-modal').classList.add('hidden');
    document.getElementById('change-password-form').reset();
}

// Handle password change
function handlePasswordChange(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const currentPassword = formData.get('current_password');
    const newPassword = formData.get('new_password');
    const confirmNewPassword = formData.get('confirm_new_password');
    
    // Validation
    if (!currentPassword || !newPassword || !confirmNewPassword) {
        showMessage('Por favor complete todos los campos', 'error');
        return;
    }
    
    if (newPassword.length < 6) {
        showMessage('La nueva contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }
    
    if (newPassword !== confirmNewPassword) {
        showMessage('Las contraseñas nuevas no coinciden', 'error');
        return;
    }
    
    // Verify current password
    if (currentPassword !== currentUser.password) {
        showMessage('La contraseña actual es incorrecta', 'error');
        return;
    }
    
    // Update password
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex].password = newPassword;
        localStorage.setItem('inmobiliariaUsers', JSON.stringify(users));
        
        // Update current user session
        currentUser.password = newPassword;
        localStorage.setItem('currentAdminUser', JSON.stringify(currentUser));
        
        showMessage('Contraseña cambiada exitosamente', 'success');
        closeChangePasswordModal();
    } else {
        showMessage('Error al actualizar la contraseña', 'error');
    }
}

// Filter users
function filterUsers() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const roleFilter = document.getElementById('role-filter').value;
    
    let filteredUsers = users;
    
    // Apply search filter
    if (searchTerm) {
        filteredUsers = filteredUsers.filter(user => 
            user.username.toLowerCase().includes(searchTerm) ||
            user.fullname.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply role filter
    if (roleFilter) {
        filteredUsers = filteredUsers.filter(user => user.role === roleFilter);
    }
    
    renderUsersTable(filteredUsers);
}

// Clear filters
function clearFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('role-filter').value = '';
    renderUsersTable();
}

// Show message
function showMessage(message, type = 'success') {
    const container = document.getElementById('message-container');
    const messageDiv = document.createElement('div');
    
    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle';
    
    messageDiv.className = `${bgColor} text-white px-6 py-3 rounded-lg shadow-lg mb-2 flex items-center`;
    messageDiv.innerHTML = `
        <i class="fas ${icon} mr-2"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}
