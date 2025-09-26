// Agent Dashboard JavaScript for Inmobiliaria Merctel

// Global variables
let currentAgent = null;
let currentSection = 'dashboard';
let myProperties = [];
let myClients = [];
let myVisits = [];
let mySales = [];

// Initialize agent dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeAgentDashboard();
    setupEventListeners();
    loadDashboardData();
});

// Initialize agent dashboard
function initializeAgentDashboard() {
    // Check if agent is logged in
    const agentData = localStorage.getItem('currentAgent');
    if (!agentData) {
        // Redirect to login if not authenticated
        window.location.href = 'login.html';
        return;
    }
    
    currentAgent = JSON.parse(agentData);
    updateAgentInterface();
    
    // Load sample data
    loadSampleData();
}

// Update agent interface
function updateAgentInterface() {
    if (currentAgent) {
        document.getElementById('agent-name').textContent = currentAgent.name || 'Agente';
        document.getElementById('agent-avatar').src = currentAgent.avatar || 'https://via.placeholder.com/40x40/3b82f6/ffffff?text=A';
    }
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    setupNavigation();
    
    // User menu
    setupUserMenu();
    
    // Notifications
    setupNotifications();
    
    // Dashboard buttons
    setupDashboardButtons();
    
    // Properties management
    setupPropertiesManagement();
    
    // Clients management
    setupClientsManagement();
    
    // Visits management
    setupVisitsManagement();
    
    // License management
    setupLicenseManagement();
    
    // Profile management
    setupProfileManagement();
}

// Setup navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetSection = this.getAttribute('href').substring(1);
            showSection(targetSection);
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active', 'bg-blue-50', 'text-blue-600'));
            navLinks.forEach(l => l.classList.add('text-gray-700'));
            
            this.classList.add('active', 'bg-blue-50', 'text-blue-600');
            this.classList.remove('text-gray-700');
        });
    });
}

// Show section
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.add('hidden'));
    
    // Show target section
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
        targetSection.classList.remove('hidden');
        currentSection = sectionName;
        
        // Load section data
        loadSectionData(sectionName);
    }
}

// Load section data
function loadSectionData(sectionName) {
    switch (sectionName) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'properties':
            loadPropertiesData();
            break;
        case 'clients':
            loadClientsData();
            break;
        case 'visits':
            loadVisitsData();
            break;
        case 'sales':
            loadSalesData();
            break;
        case 'license':
            loadLicenseData();
            break;
        case 'profile':
            loadProfileData();
            break;
    }
}

// Setup user menu
function setupUserMenu() {
    const userMenuBtn = document.getElementById('user-menu-btn');
    const userMenu = document.getElementById('user-menu');
    const logoutBtn = document.getElementById('logout-btn');
    
    if (userMenuBtn && userMenu) {
        userMenuBtn.addEventListener('click', function() {
            userMenu.classList.toggle('hidden');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!userMenuBtn.contains(e.target) && !userMenu.contains(e.target)) {
                userMenu.classList.add('hidden');
            }
        });
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            logout();
        });
    }
}

// Setup notifications
function setupNotifications() {
    const notificationsBtn = document.getElementById('notifications-btn');
    
    if (notificationsBtn) {
        notificationsBtn.addEventListener('click', function() {
            showNotifications();
        });
    }
}

// Setup dashboard buttons
function setupDashboardButtons() {
    // Add property button
    const addPropertyBtn = document.getElementById('add-property-btn');
    if (addPropertyBtn) {
        addPropertyBtn.addEventListener('click', function() {
            showAddPropertyModal();
        });
    }
    
    // Add client button
    const addClientBtn = document.getElementById('add-client-btn');
    if (addClientBtn) {
        addClientBtn.addEventListener('click', function() {
            showAddClientModal();
        });
    }
    
    // Add visit button
    const addVisitBtn = document.getElementById('add-visit-btn');
    if (addVisitBtn) {
        addVisitBtn.addEventListener('click', function() {
            showAddVisitModal();
        });
    }
}

// Setup properties management
function setupPropertiesManagement() {
    // Properties management will be handled here
}

// Setup clients management
function setupClientsManagement() {
    // Clients management will be handled here
}

// Setup visits management
function setupVisitsManagement() {
    // Visits management will be handled here
}

// Setup license management
function setupLicenseManagement() {
    const renewLicenseBtn = document.getElementById('renew-license-btn');
    if (renewLicenseBtn) {
        renewLicenseBtn.addEventListener('click', function() {
            showRenewLicenseModal();
        });
    }
    
    const buyPlanBtns = document.querySelectorAll('.buy-plan-btn');
    buyPlanBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const plan = this.getAttribute('data-plan');
            showBuyPlanModal(plan);
        });
    });
}

// Setup profile management
function setupProfileManagement() {
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveProfile();
        });
    }
    
    const changePhotoBtn = document.getElementById('change-photo-btn');
    const photoUpload = document.getElementById('photo-upload');
    
    if (changePhotoBtn && photoUpload) {
        changePhotoBtn.addEventListener('click', function() {
            photoUpload.click();
        });
        
        photoUpload.addEventListener('change', function(e) {
            if (e.target.files.length > 0) {
                uploadProfilePhoto(e.target.files[0]);
            }
        });
    }
}

// Load sample data
function loadSampleData() {
    // Sample properties for this agent
    myProperties = [
        {
            id: 1,
            title: "Apartamento moderno en Santo Domingo",
            type: "apartment",
            price: 275000,
            currency: "USD",
            status: "available",
            location: "Piantini, Santo Domingo",
            bedrooms: 2,
            bathrooms: 2,
            size: 85,
            dateAdded: "2024-01-15",
            images: ["https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg"],
            views: 45,
            inquiries: 8
        },
        {
            id: 2,
            title: "Casa con jardín en Santiago",
            type: "house",
            price: 1800,
            currency: "USD",
            status: "rented",
            location: "Santiago Centro",
            bedrooms: 4,
            bathrooms: 3,
            size: 180,
            dateAdded: "2024-01-10",
            images: ["https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg"],
            views: 32,
            inquiries: 5
        },
        {
            id: 3,
            title: "Villa de lujo en Punta Cana",
            type: "villa",
            price: 1250000,
            currency: "USD",
            status: "sold",
            location: "Punta Cana Resort",
            bedrooms: 5,
            bathrooms: 4,
            size: 350,
            dateAdded: "2024-01-05",
            images: ["https://cdn.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg"],
            views: 78,
            inquiries: 12
        }
    ];
    
    // Sample clients
    myClients = [
        {
            id: 1,
            name: "Ana Rodríguez",
            email: "ana.rodriguez@email.com",
            phone: "+1 809 456 7890",
            interests: ["apartment", "house"],
            budget: { min: 200000, max: 400000, currency: "USD" },
            lastActivity: "2024-01-20",
            visitsCount: 3,
            status: "active",
            source: "website"
        },
        {
            id: 2,
            name: "Roberto Silva",
            email: "roberto.silva@email.com",
            phone: "+1 809 567 8901",
            interests: ["villa", "house"],
            budget: { min: 800000, max: 1500000, currency: "USD" },
            lastActivity: "2024-01-18",
            visitsCount: 5,
            status: "active",
            source: "referral"
        }
    ];
    
    // Sample visits
    myVisits = [
        {
            id: 1,
            clientId: 1,
            clientName: "Ana Rodríguez",
            propertyId: 1,
            propertyTitle: "Apartamento moderno en Santo Domingo",
            date: "2024-01-25",
            time: "10:00",
            status: "scheduled",
            notes: "Primera visita"
        },
        {
            id: 2,
            clientId: 2,
            clientName: "Roberto Silva",
            propertyId: 3,
            propertyTitle: "Villa de lujo en Punta Cana",
            date: "2024-01-26",
            time: "14:00",
            status: "completed",
            notes: "Visita completada exitosamente"
        }
    ];
    
    // Sample sales
    mySales = [
        {
            id: 1,
            clientId: 2,
            clientName: "Roberto Silva",
            propertyId: 3,
            propertyTitle: "Villa de lujo en Punta Cana",
            salePrice: 1250000,
            currency: "USD",
            commission: 62500,
            commissionRate: 5,
            saleDate: "2024-01-20",
            status: "completed"
        }
    ];
}

// Load dashboard data
function loadDashboardData() {
    // Update stats
    document.getElementById('my-properties-count').textContent = myProperties.length;
    document.getElementById('sales-count').textContent = mySales.length;
    document.getElementById('visits-count').textContent = myVisits.filter(v => v.status === 'scheduled').length;
    
    // Calculate commissions
    const totalCommissions = mySales.reduce((sum, sale) => sum + sale.commission, 0);
    document.getElementById('commissions-earned').textContent = `RD$ ${(totalCommissions * 58.5).toLocaleString()}`;
    
    // Load charts
    loadSalesChart();
    loadPropertyStatusChart();
    
    // Load recent data
    loadRecentProperties();
    loadUpcomingVisits();
}

// Load sales chart
function loadSalesChart() {
    const ctx = document.getElementById('salesChart');
    if (!ctx) return;
    
    const salesData = {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
        datasets: [{
            label: 'Ventas',
            data: [1, 2, 1, 3, 2, 1],
            borderColor: 'rgb(59, 130, 246)',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            tension: 0.4
        }]
    };
    
    new Chart(ctx, {
        type: 'line',
        data: salesData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Load property status chart
function loadPropertyStatusChart() {
    const ctx = document.getElementById('propertyStatusChart');
    if (!ctx) return;
    
    const statusCounts = {
        'available': myProperties.filter(p => p.status === 'available').length,
        'sold': myProperties.filter(p => p.status === 'sold').length,
        'rented': myProperties.filter(p => p.status === 'rented').length,
        'pending': myProperties.filter(p => p.status === 'pending').length
    };
    
    const statusData = {
        labels: ['Disponible', 'Vendida', 'Rentada', 'Pendiente'],
        datasets: [{
            data: [statusCounts.available, statusCounts.sold, statusCounts.rented, statusCounts.pending],
            backgroundColor: [
                'rgb(16, 185, 129)',
                'rgb(59, 130, 246)',
                'rgb(245, 158, 11)',
                'rgb(107, 114, 128)'
            ]
        }]
    };
    
    new Chart(ctx, {
        type: 'doughnut',
        data: statusData,
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

// Load recent properties
function loadRecentProperties() {
    const container = document.getElementById('recent-properties-list');
    if (!container) return;
    
    const recentProperties = myProperties.slice(0, 5);
    container.innerHTML = '';
    
    recentProperties.forEach(property => {
        const propertyDiv = document.createElement('div');
        propertyDiv.className = 'flex items-center space-x-3 p-3 bg-gray-50 rounded-lg';
        
        const statusColor = {
            'available': 'bg-green-100 text-green-800',
            'sold': 'bg-blue-100 text-blue-800',
            'rented': 'bg-yellow-100 text-yellow-800',
            'pending': 'bg-gray-100 text-gray-800'
        }[property.status] || 'bg-gray-100 text-gray-800';
        
        propertyDiv.innerHTML = `
            <img src="${property.images[0]}" alt="${property.title}" class="w-12 h-12 rounded-lg object-cover">
            <div class="flex-1">
                <h4 class="font-medium text-gray-900">${property.title}</h4>
                <p class="text-sm text-gray-600">${property.location}</p>
                <p class="text-xs text-gray-500">${property.views} vistas, ${property.inquiries} consultas</p>
            </div>
            <span class="px-2 py-1 text-xs font-medium rounded-full ${statusColor}">
                ${property.status}
            </span>
        `;
        
        container.appendChild(propertyDiv);
    });
}

// Load upcoming visits
function loadUpcomingVisits() {
    const container = document.getElementById('upcoming-visits-list');
    if (!container) return;
    
    const upcomingVisits = myVisits.filter(v => v.status === 'scheduled').slice(0, 5);
    container.innerHTML = '';
    
    upcomingVisits.forEach(visit => {
        const visitDiv = document.createElement('div');
        visitDiv.className = 'flex items-center space-x-3 p-3 bg-gray-50 rounded-lg';
        
        visitDiv.innerHTML = `
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <i class="fas fa-calendar-alt text-blue-600"></i>
            </div>
            <div class="flex-1">
                <h4 class="font-medium text-gray-900">${visit.clientName}</h4>
                <p class="text-sm text-gray-600">${visit.propertyTitle}</p>
                <p class="text-xs text-gray-500">${formatDate(visit.date)} a las ${visit.time}</p>
            </div>
            <button class="text-blue-600 hover:text-blue-800 text-sm font-medium" onclick="viewVisitDetails(${visit.id})">
                Ver detalles
            </button>
        `;
        
        container.appendChild(visitDiv);
    });
}

// Load properties data
function loadPropertiesData() {
    const container = document.getElementById('properties-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    myProperties.forEach(property => {
        const propertyCard = document.createElement('div');
        propertyCard.className = 'property-card bg-white rounded-lg overflow-hidden shadow-md';
        
        const currencySymbol = property.currency === 'USD' ? '$' : 'RD$';
        const priceDisplay = property.status === 'rented' ? 
            `${currencySymbol}${property.price.toLocaleString()}/mes` : 
            `${currencySymbol}${property.price.toLocaleString()}`;
        
        const statusColor = {
            'available': 'bg-green-100 text-green-800',
            'sold': 'bg-blue-100 text-blue-800',
            'rented': 'bg-yellow-100 text-yellow-800',
            'pending': 'bg-gray-100 text-gray-800'
        }[property.status] || 'bg-gray-100 text-gray-800';
        
        propertyCard.innerHTML = `
            <div class="relative h-48">
                <img src="${property.images[0]}" alt="${property.title}" class="w-full h-full object-cover">
                <div class="absolute top-0 left-0 m-2 ${statusColor} px-2 py-1 rounded text-sm font-medium">
                    ${property.status}
                </div>
            </div>
            <div class="p-4">
                <h3 class="font-bold text-lg mb-1">${property.title}</h3>
                <p class="text-blue-600 font-bold text-lg mb-2">${priceDisplay}</p>
                <div class="flex items-center text-gray-500 mb-2">
                    <i class="fas fa-map-marker-alt mr-1"></i>
                    <span>${property.location}</span>
                </div>
                <div class="flex justify-between text-sm mb-4">
                    <div class="flex items-center">
                        <i class="fas fa-bed mr-1"></i>
                        <span>${property.bedrooms} hab.</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fas fa-bath mr-1"></i>
                        <span>${property.bathrooms} baños</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fas fa-ruler-combined mr-1"></i>
                        <span>${property.size} m²</span>
                    </div>
                </div>
                <div class="flex justify-between text-xs text-gray-500 mb-4">
                    <span><i class="fas fa-eye mr-1"></i>${property.views} vistas</span>
                    <span><i class="fas fa-envelope mr-1"></i>${property.inquiries} consultas</span>
                </div>
                <div class="flex space-x-2">
                    <button class="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors" onclick="editProperty(${property.id})">
                        Editar
                    </button>
                    <button class="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors" onclick="viewPropertyDetails(${property.id})">
                        Ver Detalles
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(propertyCard);
    });
}

// Load clients data
function loadClientsData() {
    const tableBody = document.getElementById('clients-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    myClients.forEach(client => {
        const row = document.createElement('tr');
        
        const currencySymbol = client.budget.currency === 'USD' ? '$' : 'RD$';
        const budgetDisplay = `${currencySymbol}${client.budget.min.toLocaleString()} - ${currencySymbol}${client.budget.max.toLocaleString()}`;
        
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                    <div class="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <i class="fas fa-user text-gray-600"></i>
                    </div>
                    <div class="ml-4">
                        <div class="text-sm font-medium text-gray-900">${client.name}</div>
                        <div class="text-sm text-gray-500">${client.source}</div>
                    </div>
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${client.email}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${client.phone}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${budgetDisplay}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${formatDate(client.lastActivity)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button class="text-blue-600 hover:text-blue-900 mr-3" onclick="editClient(${client.id})">Editar</button>
                <button class="text-green-600 hover:text-green-900" onclick="viewClientHistory(${client.id})">Historial</button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Load visits data
function loadVisitsData() {
    const tableBody = document.getElementById('visits-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    myVisits.forEach(visit => {
        const row = document.createElement('tr');
        
        const statusColor = {
            'scheduled': 'bg-blue-100 text-blue-800',
            'completed': 'bg-green-100 text-green-800',
            'cancelled': 'bg-red-100 text-red-800'
        }[visit.status] || 'bg-gray-100 text-gray-800';
        
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${visit.clientName}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visit.propertyTitle}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${formatDate(visit.date)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visit.time}</td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 py-1 text-xs font-medium rounded-full ${statusColor}">
                    ${visit.status}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button class="text-blue-600 hover:text-blue-900 mr-3" onclick="editVisit(${visit.id})">Editar</button>
                <button class="text-green-600 hover:text-green-900" onclick="completeVisit(${visit.id})">Completar</button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Load sales data
function loadSalesData() {
    const tableBody = document.getElementById('sales-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    mySales.forEach(sale => {
        const row = document.createElement('tr');
        
        const currencySymbol = sale.currency === 'USD' ? '$' : 'RD$';
        const salePriceDisplay = `${currencySymbol}${sale.salePrice.toLocaleString()}`;
        const commissionDisplay = `RD$ ${(sale.commission * 58.5).toLocaleString()}`;
        
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${sale.clientName}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${sale.propertyTitle}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${salePriceDisplay}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${commissionDisplay}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${formatDate(sale.saleDate)}</td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                    Completada
                </span>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Load license data
function loadLicenseData() {
    // License data is already loaded in the HTML
    // This function can be used to update license information dynamically
}

// Load profile data
function loadProfileData() {
    // Profile data is already loaded in the HTML
    // This function can be used to update profile information dynamically
}

// Save profile
function saveProfile() {
    const profileData = {
        name: document.getElementById('profile-name').value,
        email: document.getElementById('profile-email').value,
        phone: document.getElementById('profile-phone').value,
        birthdate: document.getElementById('profile-birthdate').value,
        address: document.getElementById('profile-address').value,
        bio: document.getElementById('profile-bio').value
    };
    
    // Update current agent data
    if (currentAgent) {
        Object.assign(currentAgent, profileData);
        localStorage.setItem('currentAgent', JSON.stringify(currentAgent));
    }
    
    showSuccessMessage('Perfil actualizado exitosamente');
}

// Upload profile photo
function uploadProfilePhoto(file) {
    // Simulate photo upload
    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById('profile-photo').src = e.target.result;
        
        // Update current agent data
        if (currentAgent) {
            currentAgent.avatar = e.target.result;
            localStorage.setItem('currentAgent', JSON.stringify(currentAgent));
        }
        
        showSuccessMessage('Foto de perfil actualizada exitosamente');
    };
    reader.readAsDataURL(file);
}

// Show renew license modal
function showRenewLicenseModal() {
    alert('Modal de renovación de licencia en desarrollo');
}

// Show buy plan modal
function showBuyPlanModal(plan) {
    alert(`Modal de compra del plan ${plan} en desarrollo`);
}

// Utility functions
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 fade-in';
    successDiv.textContent = message;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}

function showNotifications() {
    // Show notifications modal
    alert('Sistema de notificaciones en desarrollo');
}

function logout() {
    localStorage.removeItem('currentAgent');
    window.location.href = 'index.html';
}

// Modal functions (to be implemented)
function showAddPropertyModal() {
    alert('Modal de agregar propiedad en desarrollo');
}

function showAddClientModal() {
    alert('Modal de agregar cliente en desarrollo');
}

function showAddVisitModal() {
    alert('Modal de agregar visita en desarrollo');
}

// Action functions (to be implemented)
function editProperty(id) {
    alert(`Editar propiedad ${id}`);
}

function viewPropertyDetails(id) {
    alert(`Ver detalles de la propiedad ${id}`);
}

function editClient(id) {
    alert(`Editar cliente ${id}`);
}

function viewClientHistory(id) {
    alert(`Ver historial del cliente ${id}`);
}

function editVisit(id) {
    alert(`Editar visita ${id}`);
}

function completeVisit(id) {
    alert(`Completar visita ${id}`);
}

function viewVisitDetails(id) {
    alert(`Ver detalles de la visita ${id}`);
}

// Export functions for global access
window.AgentDashboard = {
    editProperty,
    viewPropertyDetails,
    editClient,
    viewClientHistory,
    editVisit,
    completeVisit,
    viewVisitDetails
};


