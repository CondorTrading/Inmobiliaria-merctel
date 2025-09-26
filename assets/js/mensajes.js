// Messages Management JavaScript for Inmobiliaria Merctel

// Global variables
let messages = [];
let currentMessage = null;
let filteredMessages = [];

// Initialize messages system
document.addEventListener('DOMContentLoaded', function() {
    initializeMessages();
    setupEventListeners();
    loadMessages();
    updateStats();
});

// Initialize messages
function initializeMessages() {
    // Load messages from localStorage
    const savedMessages = localStorage.getItem('contactMessages');
    if (savedMessages) {
        messages = JSON.parse(savedMessages);
    } else {
        // Create some sample messages for demonstration
        messages = [
            {
                id: 1,
                firstName: 'Ana',
                lastName: 'Rodríguez',
                email: 'ana.rodriguez@email.com',
                phone: '+1 (809) 555-0101',
                subject: 'venta',
                message: 'Hola, estoy interesada en comprar una casa en Santo Domingo. Me gustaría conocer las opciones disponibles en el rango de $150,000 - $200,000.',
                newsletter: true,
                status: 'unread',
                replied: false,
                timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                replies: []
            },
            {
                id: 2,
                firstName: 'Carlos',
                lastName: 'Mendoza',
                email: 'carlos.mendoza@email.com',
                phone: '+1 (809) 555-0102',
                subject: 'alquiler',
                message: 'Buenos días, necesito alquilar un apartamento de 2 habitaciones en la zona de Piantini. ¿Tienen opciones disponibles?',
                newsletter: false,
                status: 'read',
                replied: true,
                timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                replies: [
                    {
                        id: 1,
                        message: 'Hola Carlos, gracias por contactarnos. Tenemos varias opciones disponibles en Piantini. Te contactaré por teléfono para coordinar una visita.',
                        timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
                    }
                ]
            },
            {
                id: 3,
                firstName: 'María',
                lastName: 'González',
                email: 'maria.gonzalez@email.com',
                phone: '+1 (809) 555-0103',
                subject: 'asesoria',
                message: 'Estoy pensando en invertir en bienes raíces. ¿Podrían asesorarme sobre las mejores zonas para inversión en Santo Domingo?',
                newsletter: true,
                status: 'unread',
                replied: false,
                timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                replies: []
            }
        ];
        saveMessages();
    }
}

// Setup event listeners
function setupEventListeners() {
    // Filters
    document.getElementById('status-filter').addEventListener('change', filterMessages);
    document.getElementById('subject-filter').addEventListener('change', filterMessages);
    document.getElementById('refresh-btn').addEventListener('click', loadMessages);
    document.getElementById('mark-all-read-btn').addEventListener('click', markAllAsRead);
    
    // Modal controls
    document.getElementById('close-modal').addEventListener('click', closeMessageModal);
    document.getElementById('close-reply-modal').addEventListener('click', closeReplyModal);
    document.getElementById('cancel-reply').addEventListener('click', closeReplyModal);
    
    // Message actions
    document.getElementById('mark-read-btn').addEventListener('click', markAsRead);
    document.getElementById('reply-btn').addEventListener('click', openReplyModal);
    document.getElementById('delete-btn').addEventListener('click', deleteMessage);
    
    // Reply form
    document.getElementById('reply-form').addEventListener('submit', handleReply);
    
    // Close modals on outside click
    document.getElementById('message-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeMessageModal();
        }
    });
    
    document.getElementById('reply-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeReplyModal();
        }
    });
}

// Load and display messages
function loadMessages() {
    filteredMessages = [...messages];
    displayMessages();
    updateStats();
}

// Display messages
function displayMessages() {
    const container = document.getElementById('messages-container');
    const emptyState = document.getElementById('empty-state');
    
    if (filteredMessages.length === 0) {
        container.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }
    
    emptyState.classList.add('hidden');
    
    container.innerHTML = filteredMessages.map(message => `
        <div class="p-6 hover:bg-gray-50 cursor-pointer message-item" data-id="${message.id}">
            <div class="flex items-start justify-between">
                <div class="flex-1">
                    <div class="flex items-center space-x-3 mb-2">
                        <div class="flex items-center space-x-2">
                            ${message.status === 'unread' ? '<div class="w-3 h-3 bg-blue-600 rounded-full"></div>' : ''}
                            <h4 class="text-lg font-semibold text-gray-900">${message.firstName} ${message.lastName}</h4>
                        </div>
                        <span class="px-2 py-1 text-xs font-medium rounded-full ${getSubjectBadgeClass(message.subject)}">
                            ${getSubjectText(message.subject)}
                        </span>
                        ${message.replied ? '<span class="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">Respondido</span>' : ''}
                    </div>
                    <p class="text-gray-600 mb-2">${message.email}</p>
                    <p class="text-gray-800 mb-2">${message.message.substring(0, 150)}${message.message.length > 150 ? '...' : ''}</p>
                    <div class="flex items-center space-x-4 text-sm text-gray-500">
                        <span><i class="fas fa-clock mr-1"></i>${formatDate(message.timestamp)}</span>
                        <span><i class="fas fa-phone mr-1"></i>${message.phone}</span>
                        ${message.newsletter ? '<span><i class="fas fa-bell mr-1"></i>Newsletter</span>' : ''}
                    </div>
                </div>
                <div class="flex items-center space-x-2 ml-4">
                    <button class="text-blue-600 hover:text-blue-800 p-2" onclick="viewMessage(${message.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="text-green-600 hover:text-green-800 p-2" onclick="replyToMessage(${message.id})">
                        <i class="fas fa-reply"></i>
                    </button>
                    <button class="text-red-600 hover:text-red-800 p-2" onclick="deleteMessage(${message.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add click event to message items
    document.querySelectorAll('.message-item').forEach(item => {
        item.addEventListener('click', function(e) {
            if (!e.target.closest('button')) {
                const messageId = parseInt(this.getAttribute('data-id'));
                viewMessage(messageId);
            }
        });
    });
}

// Filter messages
function filterMessages() {
    const statusFilter = document.getElementById('status-filter').value;
    const subjectFilter = document.getElementById('subject-filter').value;
    
    filteredMessages = messages.filter(message => {
        const statusMatch = statusFilter === 'all' || message.status === statusFilter;
        const subjectMatch = subjectFilter === 'all' || message.subject === subjectFilter;
        return statusMatch && subjectMatch;
    });
    
    displayMessages();
}

// Update statistics
function updateStats() {
    const total = messages.length;
    const unread = messages.filter(m => m.status === 'unread').length;
    const read = messages.filter(m => m.status === 'read').length;
    const replied = messages.filter(m => m.replied).length;
    
    document.getElementById('total-messages').textContent = total;
    document.getElementById('unread-messages').textContent = unread;
    document.getElementById('read-messages').textContent = read;
    document.getElementById('replied-messages').textContent = replied;
}

// View message details
function viewMessage(messageId) {
    currentMessage = messages.find(m => m.id === messageId);
    if (!currentMessage) return;
    
    const content = document.getElementById('message-detail-content');
    content.innerHTML = `
        <div class="space-y-6">
            <div class="border-b border-gray-200 pb-4">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-xl font-semibold text-gray-900">${currentMessage.firstName} ${currentMessage.lastName}</h3>
                    <div class="flex items-center space-x-2">
                        <span class="px-2 py-1 text-xs font-medium rounded-full ${getSubjectBadgeClass(currentMessage.subject)}">
                            ${getSubjectText(currentMessage.subject)}
                        </span>
                        ${currentMessage.replied ? '<span class="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">Respondido</span>' : ''}
                    </div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                        <p class="text-gray-600"><strong>Email:</strong> ${currentMessage.email}</p>
                        <p class="text-gray-600"><strong>Teléfono:</strong> ${currentMessage.phone}</p>
                    </div>
                    <div>
                        <p class="text-gray-600"><strong>Fecha:</strong> ${formatDate(currentMessage.timestamp)}</p>
                        <p class="text-gray-600"><strong>Newsletter:</strong> ${currentMessage.newsletter ? 'Sí' : 'No'}</p>
                    </div>
                </div>
            </div>
            
            <div>
                <h4 class="text-lg font-semibold text-gray-900 mb-2">Mensaje:</h4>
                <div class="bg-gray-50 p-4 rounded-lg">
                    <p class="text-gray-800 whitespace-pre-wrap">${currentMessage.message}</p>
                </div>
            </div>
            
            ${currentMessage.replies.length > 0 ? `
                <div>
                    <h4 class="text-lg font-semibold text-gray-900 mb-2">Respuestas:</h4>
                    <div class="space-y-3">
                        ${currentMessage.replies.map(reply => `
                            <div class="bg-blue-50 p-4 rounded-lg">
                                <div class="flex items-center justify-between mb-2">
                                    <span class="text-sm font-medium text-blue-900">Respuesta</span>
                                    <span class="text-xs text-blue-600">${formatDate(reply.timestamp)}</span>
                                </div>
                                <p class="text-blue-800 whitespace-pre-wrap">${reply.message}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `;
    
    document.getElementById('message-modal').classList.remove('hidden');
}

// Reply to message
function replyToMessage(messageId) {
    currentMessage = messages.find(m => m.id === messageId);
    if (!currentMessage) return;
    
    document.getElementById('reply-to').value = currentMessage.email;
    document.getElementById('reply-subject').value = `Re: ${getSubjectText(currentMessage.subject)}`;
    document.getElementById('reply-message').value = '';
    
    document.getElementById('reply-modal').classList.remove('hidden');
}

// Open reply modal
function openReplyModal() {
    if (!currentMessage) return;
    replyToMessage(currentMessage.id);
}

// Handle reply form submission
function handleReply(e) {
    e.preventDefault();
    
    const replyMessage = document.getElementById('reply-message').value.trim();
    if (!replyMessage) return;
    
    // Add reply to message
    const reply = {
        id: Date.now(),
        message: replyMessage,
        timestamp: new Date().toISOString()
    };
    
    currentMessage.replies.push(reply);
    currentMessage.replied = true;
    currentMessage.status = 'read';
    
    saveMessages();
    loadMessages();
    closeReplyModal();
    
    // Show success message
    showSuccessMessage('Respuesta enviada exitosamente');
}

// Mark message as read
function markAsRead() {
    if (!currentMessage) return;
    
    currentMessage.status = 'read';
    saveMessages();
    loadMessages();
    closeMessageModal();
    
    showSuccessMessage('Mensaje marcado como leído');
}

// Mark all messages as read
function markAllAsRead() {
    messages.forEach(message => {
        message.status = 'read';
    });
    
    saveMessages();
    loadMessages();
    
    showSuccessMessage('Todos los mensajes marcados como leídos');
}

// Delete message
function deleteMessage(messageId) {
    if (!confirm('¿Estás seguro de que quieres eliminar este mensaje?')) return;
    
    messages = messages.filter(m => m.id !== messageId);
    saveMessages();
    loadMessages();
    closeMessageModal();
    
    showSuccessMessage('Mensaje eliminado exitosamente');
}

// Close message modal
function closeMessageModal() {
    document.getElementById('message-modal').classList.add('hidden');
    currentMessage = null;
}

// Close reply modal
function closeReplyModal() {
    document.getElementById('reply-modal').classList.add('hidden');
}

// Save messages to localStorage
function saveMessages() {
    localStorage.setItem('contactMessages', JSON.stringify(messages));
}

// Utility functions
function getSubjectText(subject) {
    const subjects = {
        'venta': 'Venta de Propiedad',
        'alquiler': 'Alquiler de Propiedad',
        'asesoria': 'Asesoría Inmobiliaria',
        'gestion': 'Gestión de Propiedades',
        'desarrollo': 'Desarrollo Inmobiliario',
        'otro': 'Otro'
    };
    return subjects[subject] || subject;
}

function getSubjectBadgeClass(subject) {
    const classes = {
        'venta': 'bg-blue-100 text-blue-800',
        'alquiler': 'bg-green-100 text-green-800',
        'asesoria': 'bg-purple-100 text-purple-800',
        'gestion': 'bg-orange-100 text-orange-800',
        'desarrollo': 'bg-red-100 text-red-800',
        'otro': 'bg-gray-100 text-gray-800'
    };
    return classes[subject] || 'bg-gray-100 text-gray-800';
}

function formatDate(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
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

// Export functions for global access
window.MessagesManager = {
    addMessage: function(messageData) {
        const newMessage = {
            id: Date.now(),
            firstName: messageData.firstName,
            lastName: messageData.lastName,
            email: messageData.email,
            phone: messageData.phone || '',
            subject: messageData.subject,
            message: messageData.message,
            newsletter: messageData.newsletter || false,
            status: 'unread',
            replied: false,
            timestamp: new Date().toISOString(),
            replies: []
        };
        
        messages.unshift(newMessage);
        saveMessages();
        
        // Show notification
        showSuccessMessage('Nuevo mensaje recibido');
        
        return newMessage;
    },
    getMessages: function() {
        return messages;
    }
};


