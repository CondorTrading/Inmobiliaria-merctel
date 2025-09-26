// Clientes Management JavaScript for Inmobiliaria Merctel

// Global variables
let clients = [];
let currentEditingClient = null;

// Initialize clients management
document.addEventListener('DOMContentLoaded', function() {
    loadClients();
    setupEventListeners();
    updateStats();
});

// Setup event listeners
function setupEventListeners() {
    // Add client button
    document.getElementById('add-client-btn').addEventListener('click', openAddClientModal);
    
    // Modal controls
    document.getElementById('close-modal').addEventListener('click', closeModal);
    document.getElementById('cancel-btn').addEventListener('click', closeModal);
    
    // Form submission
    document.getElementById('client-form').addEventListener('submit', handleFormSubmit);
    
    // Search and filters
    document.getElementById('search-input').addEventListener('input', filterClients);
    document.getElementById('status-filter').addEventListener('change', filterClients);
    document.getElementById('type-filter').addEventListener('change', filterClients);
    document.getElementById('clear-filters').addEventListener('click', clearFilters);
    
    // Export button
    document.getElementById('export-btn').addEventListener('click', exportClients);
    
    // Close modal when clicking outside
    document.getElementById('client-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
}

// Load clients from localStorage
function loadClients() {
    const savedClients = localStorage.getItem('inmobiliariaClients');
    if (savedClients) {
        clients = JSON.parse(savedClients);
    } else {
        // Add some sample clients
        clients = [
            {
                id: 1,
                cedula: '001-1234567-8',
                nombres: 'María',
                apellidos: 'González Pérez',
                email: 'maria.gonzalez@email.com',
                telefono: '809-123-4567',
                movil: '809-123-4567',
                otro_telefono: '809-987-6543',
                tipo_cliente: 'comprador',
                estado: 'activo',
                notas: 'Cliente interesado en apartamentos en Santo Domingo',
                fecha_registro: new Date().toISOString()
            },
            {
                id: 2,
                cedula: '001-2345678-9',
                nombres: 'Carlos',
                apellidos: 'Rodríguez Martínez',
                email: 'carlos.rodriguez@email.com',
                telefono: '809-234-5678',
                movil: '809-234-5678',
                otro_telefono: '',
                tipo_cliente: 'vendedor',
                estado: 'activo',
                notas: 'Propietario de casa en Santiago',
                fecha_registro: new Date().toISOString()
            },
            {
                id: 3,
                cedula: '001-3456789-0',
                nombres: 'Ana',
                apellidos: 'López Sánchez',
                email: 'ana.lopez@email.com',
                telefono: '',
                movil: '809-345-6789',
                otro_telefono: '',
                tipo_cliente: 'ambos',
                estado: 'potencial',
                notas: 'Cliente potencial, busca casa familiar',
                fecha_registro: new Date().toISOString()
            }
        ];
        saveClients();
    }
    renderClients();
}

// Save clients to localStorage
function saveClients() {
    localStorage.setItem('inmobiliariaClients', JSON.stringify(clients));
}

// Render clients table
function renderClients(filteredClients = null) {
    const tbody = document.getElementById('clients-table-body');
    const clientsToRender = filteredClients || clients;
    
    if (clientsToRender.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="px-6 py-4 text-center text-gray-500">
                    <i class="fas fa-users text-4xl mb-2"></i>
                    <p>No hay clientes registrados</p>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = clientsToRender.map(client => {
        const statusColor = {
            'activo': 'bg-green-100 text-green-800',
            'potencial': 'bg-yellow-100 text-yellow-800',
            'inactivo': 'bg-red-100 text-red-800'
        }[client.estado] || 'bg-gray-100 text-gray-800';
        
        const typeColor = {
            'comprador': 'bg-blue-100 text-blue-800',
            'vendedor': 'bg-purple-100 text-purple-800',
            'ambos': 'bg-indigo-100 text-indigo-800'
        }[client.tipo_cliente] || 'bg-gray-100 text-gray-800';
        
        const fechaRegistro = new Date(client.fecha_registro).toLocaleDateString('es-ES');
        
        return `
            <tr class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                        <div class="flex-shrink-0 h-10 w-10">
                            <div class="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <i class="fas fa-user text-blue-600"></i>
                            </div>
                        </div>
                        <div class="ml-4">
                            <div class="text-sm font-medium text-gray-900">${client.nombres} ${client.apellidos}</div>
                            <div class="text-sm text-gray-500">${client.email}</div>
                        </div>
                    </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${client.cedula}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">${client.movil}</div>
                    ${client.telefono ? `<div class="text-sm text-gray-500">${client.telefono}</div>` : ''}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${typeColor}">
                        ${client.tipo_cliente.charAt(0).toUpperCase() + client.tipo_cliente.slice(1)}
                    </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColor}">
                        ${client.estado.charAt(0).toUpperCase() + client.estado.slice(1)}
                    </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${fechaRegistro}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onclick="editClient(${client.id})" class="text-blue-600 hover:text-blue-900 mr-3">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteClient(${client.id})" class="text-red-600 hover:text-red-900">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// Update statistics
function updateStats() {
    const total = clients.length;
    const active = clients.filter(c => c.estado === 'activo').length;
    const potential = clients.filter(c => c.estado === 'potencial').length;
    const inactive = clients.filter(c => c.estado === 'inactivo').length;
    
    document.getElementById('total-clients').textContent = total;
    document.getElementById('active-clients').textContent = active;
    document.getElementById('potential-clients').textContent = potential;
    document.getElementById('inactive-clients').textContent = inactive;
}

// Open add client modal
function openAddClientModal() {
    currentEditingClient = null;
    document.getElementById('modal-title').textContent = 'Nuevo Cliente';
    document.getElementById('client-form').reset();
    document.getElementById('client-modal').classList.remove('hidden');
}

// Close modal
function closeModal() {
    document.getElementById('client-modal').classList.add('hidden');
    currentEditingClient = null;
    document.getElementById('client-form').reset();
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const clientData = {
        cedula: formData.get('cedula'),
        nombres: formData.get('nombres'),
        apellidos: formData.get('apellidos'),
        email: formData.get('email'),
        telefono: formData.get('telefono'),
        movil: formData.get('movil'),
        otro_telefono: formData.get('otro_telefono'),
        tipo_cliente: formData.get('tipo_cliente'),
        estado: formData.get('estado'),
        notas: formData.get('notas')
    };
    
    // Validate required fields
    if (!clientData.cedula || !clientData.nombres || !clientData.apellidos || 
        !clientData.email || !clientData.movil || !clientData.tipo_cliente || !clientData.estado) {
        showMessage('Por favor complete todos los campos requeridos', 'error');
        return;
    }
    
    // Check if cedula already exists (for new clients)
    if (!currentEditingClient) {
        const existingClient = clients.find(c => c.cedula === clientData.cedula);
        if (existingClient) {
            showMessage('Ya existe un cliente con esta cédula', 'error');
            return;
        }
    }
    
    if (currentEditingClient) {
        // Update existing client
        const clientIndex = clients.findIndex(c => c.id === currentEditingClient.id);
        if (clientIndex !== -1) {
            clients[clientIndex] = {
                ...clients[clientIndex],
                ...clientData
            };
            showMessage('Cliente actualizado exitosamente', 'success');
        }
    } else {
        // Add new client
        const newClient = {
            id: Date.now(),
            ...clientData,
            fecha_registro: new Date().toISOString()
        };
        clients.push(newClient);
        showMessage('Cliente agregado exitosamente', 'success');
    }
    
    saveClients();
    renderClients();
    updateStats();
    closeModal();
}

// Edit client
function editClient(clientId) {
    const client = clients.find(c => c.id === clientId);
    if (!client) return;
    
    currentEditingClient = client;
    document.getElementById('modal-title').textContent = 'Editar Cliente';
    
    // Fill form with client data
    document.getElementById('cedula').value = client.cedula;
    document.getElementById('nombres').value = client.nombres;
    document.getElementById('apellidos').value = client.apellidos;
    document.getElementById('email').value = client.email;
    document.getElementById('telefono').value = client.telefono || '';
    document.getElementById('movil').value = client.movil;
    document.getElementById('otro_telefono').value = client.otro_telefono || '';
    document.getElementById('tipo_cliente').value = client.tipo_cliente;
    document.getElementById('estado').value = client.estado;
    document.getElementById('notas').value = client.notas || '';
    
    document.getElementById('client-modal').classList.remove('hidden');
}

// Delete client
function deleteClient(clientId) {
    if (confirm('¿Está seguro de que desea eliminar este cliente?')) {
        clients = clients.filter(c => c.id !== clientId);
        saveClients();
        renderClients();
        updateStats();
        showMessage('Cliente eliminado exitosamente', 'success');
    }
}

// Filter clients
function filterClients() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const statusFilter = document.getElementById('status-filter').value;
    const typeFilter = document.getElementById('type-filter').value;
    
    let filteredClients = clients.filter(client => {
        const matchesSearch = !searchTerm || 
            client.nombres.toLowerCase().includes(searchTerm) ||
            client.apellidos.toLowerCase().includes(searchTerm) ||
            client.cedula.includes(searchTerm) ||
            client.email.toLowerCase().includes(searchTerm);
        
        const matchesStatus = !statusFilter || client.estado === statusFilter;
        const matchesType = !typeFilter || client.tipo_cliente === typeFilter;
        
        return matchesSearch && matchesStatus && matchesType;
    });
    
    renderClients(filteredClients);
}

// Clear filters
function clearFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('status-filter').value = '';
    document.getElementById('type-filter').value = '';
    renderClients();
}

// Export clients
function exportClients() {
    const csvContent = generateCSV(clients);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `clientes_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showMessage('Clientes exportados exitosamente', 'success');
}

// Generate CSV content
function generateCSV(clients) {
    const headers = ['Cédula', 'Nombres', 'Apellidos', 'Email', 'Teléfono', 'Móvil', 'Otro Teléfono', 'Tipo', 'Estado', 'Notas', 'Fecha Registro'];
    const rows = clients.map(client => [
        client.cedula,
        client.nombres,
        client.apellidos,
        client.email,
        client.telefono || '',
        client.movil,
        client.otro_telefono || '',
        client.tipo_cliente,
        client.estado,
        client.notas || '',
        new Date(client.fecha_registro).toLocaleDateString('es-ES')
    ]);
    
    return [headers, ...rows].map(row => 
        row.map(field => `"${field}"`).join(',')
    ).join('\n');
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

