// Admin Panel JavaScript for Inmobiliaria Merctel

// Global variables
let currentAdmin = null;
let currentSection = 'dashboard';
let properties = [];
let agents = [];
let clients = [];
let visits = [];
let payments = [];

// Initialize admin panel
document.addEventListener('DOMContentLoaded', function() {
    initializeAdminPanel();
    setupEventListeners();
    loadDashboardData();
});

// Initialize admin panel
function initializeAdminPanel() {
    // Check if admin is logged in
    const adminData = localStorage.getItem('currentAdmin');
    if (!adminData) {
        // Redirect to login if not authenticated
        window.location.href = 'login.html';
        return;
    }
    
    currentAdmin = JSON.parse(adminData);
    updateAdminInterface();
    
    // Load sample data
    loadSampleData();
}

// Update admin interface
function updateAdminInterface() {
    if (currentAdmin) {
        document.getElementById('admin-name').textContent = currentAdmin.name || 'Administrador';
        document.getElementById('admin-avatar').src = currentAdmin.avatar || 'https://via.placeholder.com/40x40/3b82f6/ffffff?text=A';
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
    
    // Agents management
    setupAgentsManagement();
    
    // Clients management
    setupClientsManagement();
    
    // Visits management
    setupVisitsManagement();
    
    // Payments management
    setupPaymentsManagement();
    
    // Reports
    setupReports();
    
    // Settings
    setupSettings();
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
        case 'agents':
            loadAgentsData();
            break;
        case 'clients':
            loadClientsData();
            break;
        case 'visits':
            loadVisitsData();
            break;
        case 'payments':
            loadPaymentsData();
            break;
        case 'reports':
            loadReportsData();
            break;
        case 'settings':
            loadSettingsData();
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
    
    // Add agent button
    const addAgentBtn = document.getElementById('add-agent-btn');
    if (addAgentBtn) {
        addAgentBtn.addEventListener('click', function() {
            showAddAgentModal();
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
    // Property search
    const propertySearch = document.getElementById('property-search');
    if (propertySearch) {
        propertySearch.addEventListener('input', function() {
            filterProperties();
        });
    }
    
    // Property filters
    const filters = ['property-type-filter', 'property-status-filter', 'property-agent-filter'];
    filters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', function() {
                filterProperties();
            });
        }
    });
}

// Setup agents management
function setupAgentsManagement() {
    // Agent management will be handled here
}

// Setup clients management
function setupClientsManagement() {
    // Client management will be handled here
}

// Setup visits management
function setupVisitsManagement() {
    // Visit management will be handled here
}

// Setup payments management
function setupPaymentsManagement() {
    // Payment management will be handled here
}

// Setup reports
function setupReports() {
    const generateReportBtn = document.getElementById('generate-report-btn');
    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', function() {
            generateReport();
        });
    }
    
    const exportReportBtn = document.getElementById('export-report-btn');
    if (exportReportBtn) {
        exportReportBtn.addEventListener('click', function() {
            exportReport();
        });
    }
}

// Setup settings
function setupSettings() {
    const generalSettingsForm = document.getElementById('general-settings-form');
    if (generalSettingsForm) {
        generalSettingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveGeneralSettings();
        });
    }
    
    const saveLicenseSettingsBtn = document.getElementById('save-license-settings-btn');
    if (saveLicenseSettingsBtn) {
        saveLicenseSettingsBtn.addEventListener('click', function() {
            saveLicenseSettings();
        });
    }
}

// Load sample data
function loadSampleData() {
    // Sample properties
    properties = [
        {
            id: 1,
            title: "Apartamento moderno en Santo Domingo",
            type: "apartment",
            price: 275000,
            currency: "USD",
            status: "available",
            agent: "Juan Pérez",
            agentId: 1,
            location: "Piantini, Santo Domingo",
            bedrooms: 2,
            bathrooms: 2,
            size: 85,
            dateAdded: "2024-01-15",
            images: ["https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg"]
        },
        {
            id: 2,
            title: "Casa con jardín en Santiago",
            type: "house",
            price: 1800,
            currency: "USD",
            status: "rented",
            agent: "María García",
            agentId: 2,
            location: "Santiago Centro",
            bedrooms: 4,
            bathrooms: 3,
            size: 180,
            dateAdded: "2024-01-10",
            images: ["https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg"]
        },
        {
            id: 3,
            title: "Villa de lujo en Punta Cana",
            type: "villa",
            price: 1250000,
            currency: "USD",
            status: "sold",
            agent: "Carlos López",
            agentId: 3,
            location: "Punta Cana Resort",
            bedrooms: 5,
            bathrooms: 4,
            size: 350,
            dateAdded: "2024-01-05",
            images: ["https://cdn.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg"]
        }
    ];
    
    // Sample agents
    agents = [
        {
            id: 1,
            name: "Juan Pérez",
            email: "juan.perez@inmobiliariaelite.es",
            phone: "+1 809 123 4567",
            avatar: "https://via.placeholder.com/100x100/3b82f6/ffffff?text=JP",
            status: "active",
            propertiesCount: 12,
            salesCount: 8,
            joinDate: "2023-06-15",
            license: {
                type: "intermediate",
                expiry: "2024-12-31",
                propertiesRemaining: 7
            }
        },
        {
            id: 2,
            name: "María García",
            email: "maria.garcia@inmobiliariaelite.es",
            phone: "+1 809 234 5678",
            avatar: "https://via.placeholder.com/100x100/10b981/ffffff?text=MG",
            status: "active",
            propertiesCount: 18,
            salesCount: 12,
            joinDate: "2023-03-20",
            license: {
                type: "advanced",
                expiry: "2024-12-31",
                propertiesRemaining: 32
            }
        },
        {
            id: 3,
            name: "Carlos López",
            email: "carlos.lopez@inmobiliariaelite.es",
            phone: "+1 809 345 6789",
            avatar: "https://via.placeholder.com/100x100/f59e0b/ffffff?text=CL",
            status: "active",
            propertiesCount: 25,
            salesCount: 18,
            joinDate: "2023-01-10",
            license: {
                type: "advanced",
                expiry: "2024-12-31",
                propertiesRemaining: 25
            }
        }
    ];
    
    // Sample clients
    clients = [
        {
            id: 1,
            name: "Ana Rodríguez",
            email: "ana.rodriguez@email.com",
            phone: "+1 809 456 7890",
            interests: ["apartment", "house"],
            budget: { min: 200000, max: 400000, currency: "USD" },
            lastActivity: "2024-01-20",
            visitsCount: 3,
            status: "active"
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
            status: "active"
        }
    ];
    
    // Sample visits
    visits = [
        {
            id: 1,
            clientId: 1,
            clientName: "Ana Rodríguez",
            propertyId: 1,
            propertyTitle: "Apartamento moderno en Santo Domingo",
            agentId: 1,
            agentName: "Juan Pérez",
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
            agentId: 3,
            agentName: "Carlos López",
            date: "2024-01-26",
            time: "14:00",
            status: "completed",
            notes: "Visita completada exitosamente"
        }
    ];
    
    // Sample payments
    payments = [
        {
            id: 1,
            clientId: 2,
            clientName: "Roberto Silva",
            propertyId: 3,
            propertyTitle: "Villa de lujo en Punta Cana",
            amount: 1250000,
            currency: "USD",
            method: "bank_transfer",
            status: "completed",
            date: "2024-01-20",
            commission: 62500
        }
    ];
}

// Load dashboard data
function loadDashboardData() {
    // Update stats
    document.getElementById('total-properties').textContent = properties.length;
    document.getElementById('active-agents').textContent = agents.filter(a => a.status === 'active').length;
    document.getElementById('scheduled-visits').textContent = visits.filter(v => v.status === 'scheduled').length;
    
    // Calculate monthly revenue
    const monthlyRevenue = payments
        .filter(p => p.status === 'completed')
        .reduce((sum, p) => sum + p.amount, 0);
    document.getElementById('monthly-revenue').textContent = `RD$ ${(monthlyRevenue * 58.5).toLocaleString()}`;
    
    // Load charts
    loadSalesChart();
    loadPropertyTypesChart();
    
    // Load recent data
    loadRecentProperties();
    loadRecentVisits();
}

// Load sales chart
function loadSalesChart() {
    const ctx = document.getElementById('salesChart');
    if (!ctx) return;
    
    const salesData = {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
        datasets: [{
            label: 'Ventas (RD$)',
            data: [1200000, 1500000, 1800000, 2100000, 1900000, 2400000],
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

// Load property types chart
function loadPropertyTypesChart() {
    const ctx = document.getElementById('propertyTypesChart');
    if (!ctx) return;
    
    const typeData = {
        labels: ['Apartamentos', 'Casas', 'Villas', 'Oficinas', 'Locales'],
        datasets: [{
            data: [45, 30, 15, 7, 3],
            backgroundColor: [
                'rgb(59, 130, 246)',
                'rgb(16, 185, 129)',
                'rgb(245, 158, 11)',
                'rgb(239, 68, 68)',
                'rgb(139, 92, 246)'
            ]
        }]
    };
    
    new Chart(ctx, {
        type: 'doughnut',
        data: typeData,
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
    
    const recentProperties = properties.slice(0, 4);
    container.innerHTML = '';
    
    if (recentProperties.length === 0) {
        container.innerHTML = `
            <div class="text-center py-4 text-gray-500">
                <i class="fas fa-home text-2xl mb-2"></i>
                <p class="text-sm">No hay propiedades recientes</p>
            </div>
        `;
        return;
    }
    
    recentProperties.forEach(property => {
        const propertyDiv = document.createElement('div');
        propertyDiv.className = 'flex items-center space-x-3 p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors';
        
        const statusColor = {
            'available': 'bg-green-100 text-green-800',
            'sold': 'bg-blue-100 text-blue-800',
            'rented': 'bg-yellow-100 text-yellow-800',
            'pending': 'bg-gray-100 text-gray-800'
        }[property.status] || 'bg-gray-100 text-gray-800';
        
        const statusText = {
            'available': 'Disponible',
            'sold': 'Vendida',
            'rented': 'Alquilada',
            'pending': 'Pendiente'
        }[property.status] || property.status;
        
        propertyDiv.innerHTML = `
            <img src="${property.images[0]}" alt="${property.title}" class="w-10 h-10 rounded-lg object-cover">
            <div class="flex-1 min-w-0">
                <h4 class="font-medium text-gray-900 text-sm truncate">${property.title}</h4>
                <p class="text-xs text-gray-600 truncate">${property.location}</p>
            </div>
            <span class="px-2 py-1 text-xs font-medium rounded-full ${statusColor} whitespace-nowrap">
                ${statusText}
            </span>
        `;
        
        container.appendChild(propertyDiv);
    });
}

// Load recent visits
function loadRecentVisits() {
    const container = document.getElementById('recent-visits-list');
    if (!container) return;
    
    const recentVisits = visits.slice(0, 5);
    container.innerHTML = '';
    
    recentVisits.forEach(visit => {
        const visitDiv = document.createElement('div');
        visitDiv.className = 'flex items-center space-x-3 p-3 bg-gray-50 rounded-lg';
        
        const statusColor = {
            'scheduled': 'bg-blue-100 text-blue-800',
            'completed': 'bg-green-100 text-green-800',
            'cancelled': 'bg-red-100 text-red-800'
        }[visit.status] || 'bg-gray-100 text-gray-800';
        
        visitDiv.innerHTML = `
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <i class="fas fa-calendar-alt text-blue-600"></i>
            </div>
            <div class="flex-1">
                <h4 class="font-medium text-gray-900">${visit.clientName}</h4>
                <p class="text-sm text-gray-600">${visit.propertyTitle}</p>
                <p class="text-xs text-gray-500">${visit.date} a las ${visit.time}</p>
            </div>
            <span class="px-2 py-1 text-xs font-medium rounded-full ${statusColor}">
                ${visit.status}
            </span>
        `;
        
        container.appendChild(visitDiv);
    });
}

// Load properties data
function loadPropertiesData() {
    const tableBody = document.getElementById('properties-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    properties.forEach(property => {
        const row = document.createElement('tr');
        
        const statusColor = {
            'available': 'bg-green-100 text-green-800',
            'sold': 'bg-blue-100 text-blue-800',
            'rented': 'bg-yellow-100 text-yellow-800',
            'pending': 'bg-gray-100 text-gray-800'
        }[property.status] || 'bg-gray-100 text-gray-800';
        
        const currencySymbol = property.currency === 'USD' ? '$' : 'RD$';
        const priceDisplay = property.status === 'rented' ? 
            `${currencySymbol}${property.price.toLocaleString()}/mes` : 
            `${currencySymbol}${property.price.toLocaleString()}`;
        
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                    <img src="${property.images[0]}" alt="${property.title}" class="w-10 h-10 rounded-lg object-cover">
                    <div class="ml-4">
                        <div class="text-sm font-medium text-gray-900">${property.title}</div>
                        <div class="text-sm text-gray-500">${property.location}</div>
                    </div>
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${property.type}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${priceDisplay}</td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 py-1 text-xs font-medium rounded-full ${statusColor}">
                    ${property.status}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${property.agent}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${formatDate(property.dateAdded)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button class="text-blue-600 hover:text-blue-900 mr-3" onclick="editProperty(${property.id})">Editar</button>
                <button class="text-red-600 hover:text-red-900" onclick="deleteProperty(${property.id})">Eliminar</button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Load agents data
function loadAgentsData() {
    const container = document.getElementById('agents-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    agents.forEach(agent => {
        const agentCard = document.createElement('div');
        agentCard.className = 'agent-card bg-white p-6 rounded-lg shadow-md';
        
        const licenseStatus = getLicenseStatus(agent.license.expiry);
        const licenseColor = {
            'active': 'text-green-600',
            'warning': 'text-yellow-600',
            'expired': 'text-red-600'
        }[licenseStatus];
        
        agentCard.innerHTML = `
            <div class="flex items-center space-x-4 mb-4">
                <img src="${agent.avatar}" alt="${agent.name}" class="agent-avatar">
                <div>
                    <h3 class="text-lg font-semibold text-gray-900">${agent.name}</h3>
                    <p class="text-sm text-gray-600">${agent.email}</p>
                    <p class="text-sm text-gray-600">${agent.phone}</p>
                </div>
            </div>
            
            <div class="grid grid-cols-2 gap-4 mb-4">
                <div class="text-center">
                    <p class="text-2xl font-bold text-blue-600">${agent.propertiesCount}</p>
                    <p class="text-sm text-gray-600">Propiedades</p>
                </div>
                <div class="text-center">
                    <p class="text-2xl font-bold text-green-600">${agent.salesCount}</p>
                    <p class="text-sm text-gray-600">Ventas</p>
                </div>
            </div>
            
            <div class="mb-4">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-medium text-gray-700">Licencia</span>
                    <span class="text-sm font-medium ${licenseColor}">${agent.license.type}</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-blue-600 h-2 rounded-full" style="width: ${(agent.license.propertiesRemaining / getMaxProperties(agent.license.type)) * 100}%"></div>
                </div>
                <p class="text-xs text-gray-500 mt-1">${agent.license.propertiesRemaining} propiedades restantes</p>
            </div>
            
            <div class="flex space-x-2">
                <button class="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors" onclick="editAgent(${agent.id})">
                    Editar
                </button>
                <button class="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors" onclick="viewAgentDetails(${agent.id})">
                    Ver Detalles
                </button>
            </div>
        `;
        
        container.appendChild(agentCard);
    });
}

// Load clients data
function loadClientsData() {
    const tableBody = document.getElementById('clients-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    clients.forEach(client => {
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
    
    visits.forEach(visit => {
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
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${visit.agentName}</td>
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

// Load payments data
function loadPaymentsData() {
    const tableBody = document.getElementById('payments-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    payments.forEach(payment => {
        const row = document.createElement('tr');
        
        const statusColor = {
            'completed': 'bg-green-100 text-green-800',
            'pending': 'bg-yellow-100 text-yellow-800',
            'failed': 'bg-red-100 text-red-800'
        }[payment.status] || 'bg-gray-100 text-gray-800';
        
        const currencySymbol = payment.currency === 'USD' ? '$' : 'RD$';
        const amountDisplay = `${currencySymbol}${payment.amount.toLocaleString()}`;
        
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#${payment.id}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${payment.clientName}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${payment.propertyTitle}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${amountDisplay}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${payment.method}</td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 py-1 text-xs font-medium rounded-full ${statusColor}">
                    ${payment.status}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${formatDate(payment.date)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button class="text-blue-600 hover:text-blue-900 mr-3" onclick="viewPayment(${payment.id})">Ver</button>
                <button class="text-green-600 hover:text-green-900" onclick="processPayment(${payment.id})">Procesar</button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Filter properties
function filterProperties() {
    const search = document.getElementById('property-search').value.toLowerCase();
    const typeFilter = document.getElementById('property-type-filter').value;
    const statusFilter = document.getElementById('property-status-filter').value;
    const agentFilter = document.getElementById('property-agent-filter').value;
    
    const filteredProperties = properties.filter(property => {
        const matchesSearch = property.title.toLowerCase().includes(search) || 
                             property.location.toLowerCase().includes(search);
        const matchesType = !typeFilter || property.type === typeFilter;
        const matchesStatus = !statusFilter || property.status === statusFilter;
        const matchesAgent = !agentFilter || property.agentId.toString() === agentFilter;
        
        return matchesSearch && matchesType && matchesStatus && matchesAgent;
    });
    
    // Update table with filtered results
    updatePropertiesTable(filteredProperties);
}

// Update properties table
function updatePropertiesTable(filteredProperties) {
    const tableBody = document.getElementById('properties-table-body');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    filteredProperties.forEach(property => {
        const row = document.createElement('tr');
        
        const statusColor = {
            'available': 'bg-green-100 text-green-800',
            'sold': 'bg-blue-100 text-blue-800',
            'rented': 'bg-yellow-100 text-yellow-800',
            'pending': 'bg-gray-100 text-gray-800'
        }[property.status] || 'bg-gray-100 text-gray-800';
        
        const currencySymbol = property.currency === 'USD' ? '$' : 'RD$';
        const priceDisplay = property.status === 'rented' ? 
            `${currencySymbol}${property.price.toLocaleString()}/mes` : 
            `${currencySymbol}${property.price.toLocaleString()}`;
        
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                    <img src="${property.images[0]}" alt="${property.title}" class="w-10 h-10 rounded-lg object-cover">
                    <div class="ml-4">
                        <div class="text-sm font-medium text-gray-900">${property.title}</div>
                        <div class="text-sm text-gray-500">${property.location}</div>
                    </div>
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${property.type}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${priceDisplay}</td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 py-1 text-xs font-medium rounded-full ${statusColor}">
                    ${property.status}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${property.agent}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${formatDate(property.dateAdded)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button class="text-blue-600 hover:text-blue-900 mr-3" onclick="editProperty(${property.id})">Editar</button>
                <button class="text-red-600 hover:text-red-900" onclick="deleteProperty(${property.id})">Eliminar</button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Generate report
function generateReport() {
    const reportType = document.getElementById('report-type').value;
    const dateFrom = document.getElementById('report-date-from').value;
    const dateTo = document.getElementById('report-date-to').value;
    
    if (!dateFrom || !dateTo) {
        alert('Por favor seleccione las fechas del reporte.');
        return;
    }
    
    // Simulate report generation
    const reportResults = document.getElementById('report-results');
    const reportContent = document.getElementById('report-content');
    
    reportContent.innerHTML = `
        <div class="bg-gray-50 p-4 rounded-lg">
            <h4 class="font-semibold text-gray-800 mb-2">Reporte de ${reportType}</h4>
            <p class="text-sm text-gray-600 mb-4">Período: ${formatDate(dateFrom)} - ${formatDate(dateTo)}</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="bg-white p-4 rounded-lg">
                    <h5 class="font-medium text-gray-800">Total Registros</h5>
                    <p class="text-2xl font-bold text-blue-600">${Math.floor(Math.random() * 100) + 50}</p>
                </div>
                <div class="bg-white p-4 rounded-lg">
                    <h5 class="font-medium text-gray-800">Valor Total</h5>
                    <p class="text-2xl font-bold text-green-600">RD$ ${(Math.random() * 1000000 + 500000).toLocaleString()}</p>
                </div>
                <div class="bg-white p-4 rounded-lg">
                    <h5 class="font-medium text-gray-800">Promedio</h5>
                    <p class="text-2xl font-bold text-purple-600">RD$ ${(Math.random() * 100000 + 50000).toLocaleString()}</p>
                </div>
            </div>
        </div>
    `;
    
    reportResults.classList.remove('hidden');
}

// Export report
function exportReport() {
    // Simulate report export
    alert('Reporte exportado exitosamente');
}

// Save general settings
function saveGeneralSettings() {
    const settings = {
        companyName: document.getElementById('company-name').value,
        contactEmail: document.getElementById('contact-email').value,
        contactPhone: document.getElementById('contact-phone').value,
        companyAddress: document.getElementById('company-address').value
    };
    
    // Save to localStorage (in real app, save to server)
    localStorage.setItem('adminSettings', JSON.stringify(settings));
    
    showSuccessMessage('Configuración guardada exitosamente');
}

// Save license settings
function saveLicenseSettings() {
    const licenseSettings = {
        basicPlanPrice: document.getElementById('basic-plan-price').value,
        intermediatePlanPrice: document.getElementById('intermediate-plan-price').value,
        advancedPlanPrice: document.getElementById('advanced-plan-price').value,
        licenseDuration: document.getElementById('license-duration').value
    };
    
    // Save to localStorage (in real app, save to server)
    localStorage.setItem('licenseSettings', JSON.stringify(licenseSettings));
    
    showSuccessMessage('Configuración de licencias guardada exitosamente');
}

// Utility functions
function getLicenseStatus(expiryDate) {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
    
    if (daysUntilExpiry < 0) return 'expired';
    if (daysUntilExpiry < 30) return 'warning';
    return 'active';
}

function getMaxProperties(licenseType) {
    const limits = {
        'basic': 3,
        'intermediate': 10,
        'advanced': 50
    };
    return limits[licenseType] || 3;
}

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
    localStorage.removeItem('currentAdmin');
    window.location.href = 'login.html';
}

// Modal functions (to be implemented)
function showAddPropertyModal() {
    alert('Modal de agregar propiedad en desarrollo');
}

function showAddAgentModal() {
    alert('Modal de agregar agente en desarrollo');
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

function deleteProperty(id) {
    if (confirm('¿Está seguro de que desea eliminar esta propiedad?')) {
        alert(`Propiedad ${id} eliminada`);
    }
}

function editAgent(id) {
    alert(`Editar agente ${id}`);
}

function viewAgentDetails(id) {
    alert(`Ver detalles del agente ${id}`);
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

function viewPayment(id) {
    alert(`Ver pago ${id}`);
}

function processPayment(id) {
    alert(`Procesar pago ${id}`);
}

// Export functions for global access
window.AdminPanel = {
    editProperty,
    deleteProperty,
    editAgent,
    viewAgentDetails,
    editClient,
    viewClientHistory,
    editVisit,
    completeVisit,
    viewPayment,
    processPayment
};
