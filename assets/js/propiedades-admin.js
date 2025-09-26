// Properties Management JavaScript
let properties = [];
let currentUser = null;
let editingPropertyId = null;
let mainImage = null;
let propertyImages = [];
let propertyVideo = null;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadCurrentUser();
    loadProperties();
    setupEventListeners();
    updateStats();
    renderProperties();
});

// Load current user from session
function loadCurrentUser() {
    const currentUserData = localStorage.getItem('currentAdminUser');
    if (currentUserData) {
        currentUser = JSON.parse(currentUserData);
        updateUserInfo();
    }
}

// Update user info in header
function updateUserInfo() {
    const userInfoElement = document.getElementById('user-info');
    if (userInfoElement && currentUser) {
        userInfoElement.textContent = `${currentUser.fullname} (${getRoleDisplayName(currentUser.role)})`;
    }
    
    // Show filter info for agents
    const filterInfoElement = document.getElementById('properties-filter-info');
    if (filterInfoElement && currentUser && currentUser.role === 'agent') {
        filterInfoElement.classList.remove('hidden');
    }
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

// Load properties from localStorage
function loadProperties() {
    const savedProperties = localStorage.getItem('inmobiliariaProperties');
    if (savedProperties) {
        const allProperties = JSON.parse(savedProperties);
        
        // Filter properties based on user role
        if (currentUser && (currentUser.role === 'agent')) {
            // Agents only see their own properties
            properties = allProperties.filter(p => p.agent_id === currentUser.id);
        } else {
            // Admin, supervisor, manager see all properties
            properties = allProperties;
        }
    } else {
        // Initialize with sample properties only if current user is admin
        if (currentUser && currentUser.role === 'admin') {
            properties = [
                {
                    id: 1,
                    title: 'Casa en Zona Colonial',
                    type: 'casa',
                    price: 150000,
                    location: 'Santo Domingo, República Dominicana',
                    bedrooms: 3,
                    bathrooms: 2,
                    area: 120,
                    status: 'disponible',
                    description: 'Hermosa casa colonial en el corazón de la Zona Colonial, con patio interior y techos altos.',
                    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500',
                    agent_id: 1,
                    agent_name: 'Administrador',
                    created_at: new Date().toISOString()
                },
                {
                    id: 2,
                    title: 'Apartamento Moderno',
                    type: 'apartamento',
                    price: 95000,
                    location: 'Punta Cana, República Dominicana',
                    bedrooms: 2,
                    bathrooms: 2,
                    area: 85,
                    status: 'disponible',
                    description: 'Apartamento moderno con vista al mar, piscina comunal y gimnasio.',
                    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500',
                    agent_id: 1,
                    agent_name: 'Administrador',
                    created_at: new Date().toISOString()
                }
            ];
            localStorage.setItem('inmobiliariaProperties', JSON.stringify(properties));
        } else {
            // For agents, start with empty array
            properties = [];
        }
    }
}

// Setup event listeners
function setupEventListeners() {
    // Modal controls
    document.getElementById('add-property-btn').addEventListener('click', openAddPropertyModal);
    document.getElementById('close-modal').addEventListener('click', closeModal);
    document.getElementById('cancel-btn').addEventListener('click', closeModal);
    
    // Form submission
    document.getElementById('property-form').addEventListener('submit', handlePropertySubmit);
    
    // Image and video management
    document.getElementById('add-main-image-btn').addEventListener('click', () => document.getElementById('main-image-file').click());
    document.getElementById('add-image-btn').addEventListener('click', () => document.getElementById('additional-images-file').click());
    document.getElementById('add-video-btn').addEventListener('click', addVideoField);
    
    // File upload handlers
    document.getElementById('main-image-file').addEventListener('change', handleMainImageUpload);
    document.getElementById('additional-images-file').addEventListener('change', handleAdditionalImagesUpload);
    
    // Search and filters
    document.getElementById('search-input').addEventListener('input', filterProperties);
    document.getElementById('type-filter').addEventListener('change', filterProperties);
    document.getElementById('province-filter').addEventListener('change', filterProperties);
    document.getElementById('operation-filter').addEventListener('change', filterProperties);
    document.getElementById('status-filter').addEventListener('change', filterProperties);
    document.getElementById('clear-filters').addEventListener('click', clearFilters);
    
    // Close modal when clicking outside
    document.getElementById('property-modal').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });
}

// Render properties grid
function renderProperties(filteredProperties = null) {
    const grid = document.getElementById('properties-grid');
    const propertiesToRender = filteredProperties || properties;
    
    if (propertiesToRender.length === 0) {
        const isAgent = currentUser && currentUser.role === 'agent';
        const message = isAgent ? 
            'No tienes propiedades registradas' : 
            'No hay propiedades';
        const subMessage = isAgent ? 
            'Comienza agregando tu primera propiedad' : 
            'Comienza agregando la primera propiedad';
            
        grid.innerHTML = `
            <div class="col-span-full text-center py-12">
                <i class="fas fa-home text-6xl text-gray-300 mb-4"></i>
                <h3 class="text-xl font-semibold text-gray-600 mb-2">${message}</h3>
                <p class="text-gray-500">${subMessage}</p>
                ${isAgent ? '<p class="text-sm text-gray-400 mt-2">Solo puedes ver y gestionar tus propias propiedades</p>' : ''}
            </div>
        `;
        return;
    }
    
    grid.innerHTML = propertiesToRender.map(property => `
        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div class="relative">
                <img src="${property.image}" alt="${property.title}" 
                     class="w-full h-48 object-cover"
                     onerror="this.src='https://via.placeholder.com/400x300?text=Sin+Imagen'">
                <div class="absolute top-2 right-2">
                    <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeClass(property.status)}">
                        ${getStatusDisplayName(property.status)}
                    </span>
                </div>
                ${property.images && property.images.length > 1 ? `
                    <div class="absolute bottom-2 left-2">
                        <span class="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full bg-black bg-opacity-50 text-white">
                            <i class="fas fa-images mr-1"></i>${property.images.length} fotos
                        </span>
                    </div>
                ` : ''}
                ${property.video ? `
                    <div class="absolute bottom-2 right-2">
                        <span class="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full bg-red-600 text-white">
                            <i class="fas fa-video mr-1"></i>Video
                        </span>
                    </div>
                ` : ''}
            </div>
            
            <div class="p-4">
                <h3 class="text-lg font-semibold text-gray-800 mb-2">${property.title}</h3>
                <p class="text-gray-600 text-sm mb-2">
                    <i class="fas fa-map-marker-alt mr-1"></i>${property.location}
                </p>
                
                <div class="flex items-center justify-between mb-3">
                    <span class="text-2xl font-bold text-green-600">${property.currency === 'DOP' ? 'RD$' : '$'}${property.price.toLocaleString()}</span>
                    <span class="text-sm text-gray-500">${property.area} m²</span>
                </div>
                
                <div class="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <span><i class="fas fa-bed mr-1"></i>${property.bedrooms} hab</span>
                    <span><i class="fas fa-bath mr-1"></i>${property.bathrooms} baños</span>
                    <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getOperationBadgeClass(property.operation)}">
                        ${getOperationDisplayName(property.operation)}
                    </span>
                </div>
                
                <div class="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeBadgeClass(property.type)}">
                        ${getTypeDisplayName(property.type)}
                    </span>
                </div>
                
                <p class="text-gray-600 text-sm mb-4 line-clamp-2">${property.description}</p>
                
                <div class="flex space-x-2">
                    <button onclick="editProperty(${property.id})" 
                            class="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm transition-colors">
                        <i class="fas fa-edit mr-1"></i>Editar
                    </button>
                    <button onclick="deleteProperty(${property.id})" 
                            class="flex-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg text-sm transition-colors">
                        <i class="fas fa-trash mr-1"></i>Eliminar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Get status badge class
function getStatusBadgeClass(status) {
    const classes = {
        'disponible': 'bg-green-100 text-green-800',
        'reservada': 'bg-yellow-100 text-yellow-800',
        'vendida': 'bg-red-100 text-red-800'
    };
    return classes[status] || 'bg-gray-100 text-gray-800';
}

// Get status display name
function getStatusDisplayName(status) {
    const names = {
        'disponible': 'Disponible',
        'reservada': 'Reservada',
        'vendida': 'Vendida'
    };
    return names[status] || status;
}

// Get type badge class
function getTypeBadgeClass(type) {
    const classes = {
        'casa': 'bg-blue-100 text-blue-800',
        'apartamento': 'bg-purple-100 text-purple-800',
        'terreno': 'bg-green-100 text-green-800',
        'local': 'bg-orange-100 text-orange-800'
    };
    return classes[type] || 'bg-gray-100 text-gray-800';
}

// Get type display name
function getTypeDisplayName(type) {
    const names = {
        'casa': 'Casa',
        'apartamento': 'Apartamento',
        'locales': 'Locales',
        'villas': 'Villas',
        'fincas': 'Fincas',
        'terreno': 'Terreno',
        'nave': 'Nave',
        'oficinas': 'Oficinas',
        'penthouses': 'Penthouses',
        'negocios': 'Negocios',
        'modulos': 'Módulos',
        'townhouse': 'Townhouse',
        'loft': 'Loft'
    };
    return names[type] || type;
}

// Get operation badge class
function getOperationBadgeClass(operation) {
    const classes = {
        'venta': 'bg-green-100 text-green-800',
        'alquiler': 'bg-blue-100 text-blue-800',
        'airbnb': 'bg-pink-100 text-pink-800'
    };
    return classes[operation] || 'bg-gray-100 text-gray-800';
}

// Get operation display name
function getOperationDisplayName(operation) {
    const names = {
        'venta': 'Venta',
        'alquiler': 'Alquiler',
        'airbnb': 'Airbnb'
    };
    return names[operation] || operation;
}

// Update statistics
function updateStats() {
    const totalProperties = properties.length;
    const forSale = properties.filter(p => p.status === 'disponible').length;
    const sold = properties.filter(p => p.status === 'vendida').length;
    const totalValue = properties.reduce((sum, p) => sum + p.price, 0);
    
    document.getElementById('total-properties').textContent = totalProperties;
    document.getElementById('for-sale').textContent = forSale;
    document.getElementById('sold').textContent = sold;
    document.getElementById('total-value').textContent = `$${totalValue.toLocaleString()}`;
}

// Open add property modal
function openAddPropertyModal() {
    editingPropertyId = null;
    document.getElementById('modal-title').textContent = 'Nueva Propiedad';
    document.getElementById('property-form').reset();
    document.getElementById('property-modal').classList.remove('hidden');
}

// Close modal
function closeModal() {
    document.getElementById('property-modal').classList.add('hidden');
    document.getElementById('property-form').reset();
    editingPropertyId = null;
    mainImage = null;
    propertyImages = [];
    propertyVideo = null;
    clearMainImageContainer();
    clearImagesContainer();
    clearVideoContainer();
}

// Handle main image upload
function handleMainImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
        showMessage('Por favor selecciona un archivo de imagen válido', 'error');
        return;
    }
    
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
        showMessage('La imagen es demasiado grande. Máximo 5MB', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        mainImage = e.target.result;
        displayMainImage();
    };
    reader.readAsDataURL(file);
}

// Display main image
function displayMainImage() {
    const container = document.getElementById('main-image-container');
    
    const imageDiv = document.createElement('div');
    imageDiv.className = 'flex items-center space-x-3 p-3 border border-gray-300 rounded-lg bg-blue-50';
    imageDiv.innerHTML = `
        <div class="flex-1">
            <img src="${mainImage}" alt="Imagen principal" class="w-20 h-20 object-cover rounded-lg">
            <p class="text-xs text-gray-500 mt-1">Imagen principal seleccionada</p>
        </div>
        <div class="flex items-center space-x-2">
            <span class="text-xs text-blue-600 font-semibold">Principal</span>
            <button type="button" onclick="removeMainImage()" class="text-red-500 hover:text-red-700">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    container.appendChild(imageDiv);
    
    // Hide add main image button
    document.getElementById('add-main-image-btn').style.display = 'none';
}

// Handle additional images upload
function handleAdditionalImagesUpload(event) {
    const files = Array.from(event.target.files);
    
    if (files.length === 0) return;
    
    // Check if adding these files would exceed the limit
    if (propertyImages.length + files.length > 6) {
        showMessage('Máximo 6 imágenes adicionales permitidas', 'error');
        return;
    }
    
    files.forEach(file => {
        if (!file.type.startsWith('image/')) {
            showMessage(`El archivo ${file.name} no es una imagen válida`, 'error');
            return;
        }
        
        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            showMessage(`La imagen ${file.name} es demasiado grande. Máximo 5MB`, 'error');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            propertyImages.push(e.target.result);
            renderImagesContainer();
            updateAddImageButton();
        };
        reader.readAsDataURL(file);
    });
    
    // Clear the input
    event.target.value = '';
}

// Remove main image field
function removeMainImage() {
    mainImage = null;
    clearMainImageContainer();
    document.getElementById('add-main-image-btn').style.display = 'block';
}

// Clear main image container
function clearMainImageContainer() {
    document.getElementById('main-image-container').innerHTML = '';
    mainImage = null;
}

// Add image field
function addImageField() {
    if (propertyImages.length >= 6) {
        showMessage('Máximo 6 imágenes adicionales permitidas', 'error');
        return;
    }
    
    const container = document.getElementById('images-container');
    const imageIndex = propertyImages.length;
    
    const imageDiv = document.createElement('div');
    imageDiv.className = 'flex items-center space-x-3 p-3 border border-gray-300 rounded-lg';
    imageDiv.innerHTML = `
        <div class="flex-1">
            <input type="url" 
                   id="image-${imageIndex}" 
                   placeholder="https://ejemplo.com/imagen${imageIndex + 1}.jpg"
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm">
        </div>
        <div class="flex items-center space-x-2">
            <span class="text-xs text-gray-500">${imageIndex === 0 ? 'Principal' : `Imagen ${imageIndex + 1}`}</span>
            <button type="button" onclick="removeImage(${imageIndex})" class="text-red-500 hover:text-red-700">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    container.appendChild(imageDiv);
    propertyImages.push('');
    
    // Update add button visibility
    updateAddImageButton();
}

// Remove image field
function removeImage(index) {
    propertyImages.splice(index, 1);
    renderImagesContainer();
    updateAddImageButton();
}

// Render images container
function renderImagesContainer() {
    const container = document.getElementById('images-container');
    container.innerHTML = '';
    
    propertyImages.forEach((image, index) => {
        const imageDiv = document.createElement('div');
        imageDiv.className = 'flex items-center space-x-3 p-3 border border-gray-300 rounded-lg';
        imageDiv.innerHTML = `
            <div class="flex-1">
                <img src="${image}" alt="Imagen adicional ${index + 1}" class="w-20 h-20 object-cover rounded-lg">
                <p class="text-xs text-gray-500 mt-1">Imagen adicional ${index + 1}</p>
            </div>
            <div class="flex items-center space-x-2">
                <span class="text-xs text-gray-500">Imagen ${index + 1}</span>
                <button type="button" onclick="removeImage(${index})" class="text-red-500 hover:text-red-700">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        container.appendChild(imageDiv);
    });
}

// Clear images container
function clearImagesContainer() {
    document.getElementById('images-container').innerHTML = '';
    propertyImages = [];
    updateAddImageButton();
}

// Update add image button
function updateAddImageButton() {
    const addBtn = document.getElementById('add-image-btn');
    if (propertyImages.length >= 6) {
        addBtn.style.display = 'none';
    } else {
        addBtn.style.display = 'block';
    }
}

// Add video field
function addVideoField() {
    if (propertyVideo !== null) {
        showMessage('Solo se permite un video por propiedad', 'error');
        return;
    }
    
    const container = document.getElementById('video-container');
    
    const videoDiv = document.createElement('div');
    videoDiv.className = 'flex items-center space-x-3 p-3 border border-gray-300 rounded-lg';
    videoDiv.innerHTML = `
        <div class="flex-1">
            <input type="url" 
                   id="video-url" 
                   placeholder="https://ejemplo.com/video.mp4 o https://youtube.com/watch?v=..."
                   class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm">
        </div>
        <div class="flex items-center space-x-2">
            <span class="text-xs text-gray-500">Video</span>
            <button type="button" onclick="removeVideo()" class="text-red-500 hover:text-red-700">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    container.appendChild(videoDiv);
    propertyVideo = '';
    
    // Hide add video button
    document.getElementById('add-video-btn').style.display = 'none';
}

// Remove video field
function removeVideo() {
    propertyVideo = null;
    clearVideoContainer();
    document.getElementById('add-video-btn').style.display = 'block';
}

// Clear video container
function clearVideoContainer() {
    document.getElementById('video-container').innerHTML = '';
    propertyVideo = null;
}

// Edit property
function editProperty(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;
    
    editingPropertyId = propertyId;
    document.getElementById('modal-title').textContent = 'Editar Propiedad';
    
    // Fill form with property data
    document.getElementById('title').value = property.title;
    document.getElementById('type').value = property.type;
    document.getElementById('price').value = property.price;
    document.getElementById('currency').value = property.currency || 'USD';
    document.getElementById('province').value = property.province || '';
    document.getElementById('city').value = property.city || '';
    document.getElementById('bedrooms').value = property.bedrooms;
    document.getElementById('bathrooms').value = property.bathrooms;
    document.getElementById('area').value = property.area;
    document.getElementById('operation').value = property.operation || 'venta';
    document.getElementById('status').value = property.status;
    document.getElementById('description').value = property.description;
    
    // Load main image
    mainImage = property.mainImage || null;
    if (mainImage) {
        addMainImageField();
        document.getElementById('main-image-url').value = mainImage;
    }
    
    // Load additional images
    propertyImages = property.images || [];
    renderImagesContainer();
    updateAddImageButton();
    
    // Load video
    propertyVideo = property.video || null;
    if (propertyVideo) {
        addVideoField();
        document.getElementById('video-url').value = propertyVideo;
    }
    
    document.getElementById('property-modal').classList.remove('hidden');
}

// Delete property
function deleteProperty(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;
    
    if (confirm(`¿Estás seguro de que quieres eliminar la propiedad "${property.title}"?`)) {
        // Remove from the full properties list in localStorage
        const allProperties = JSON.parse(localStorage.getItem('inmobiliariaProperties') || '[]');
        const updatedAllProperties = allProperties.filter(p => p.id !== propertyId);
        localStorage.setItem('inmobiliariaProperties', JSON.stringify(updatedAllProperties));
        
        // Reload properties to get the filtered view
        loadProperties();
        renderProperties();
        updateStats();
        showMessage('Propiedad eliminada exitosamente', 'success');
    }
}

// Handle property form submission
function handlePropertySubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    
    // Collect main image
    const mainImageInput = document.getElementById('main-image-url');
    const mainImageUrl = mainImageInput ? mainImageInput.value.trim() : null;
    
    // Collect additional images
    const images = [];
    for (let i = 0; i < propertyImages.length; i++) {
        const imageInput = document.getElementById(`image-${i}`);
        if (imageInput && imageInput.value.trim()) {
            images.push(imageInput.value.trim());
        }
    }
    
    // Collect video
    const videoInput = document.getElementById('video-url');
    const video = videoInput ? videoInput.value.trim() : null;
    
    const propertyData = {
        title: formData.get('title'),
        type: formData.get('type'),
        price: parseFloat(formData.get('price')),
        currency: formData.get('currency'),
        province: formData.get('province'),
        city: formData.get('city'),
        location: `${formData.get('city')}, ${formData.get('province')}`,
        bedrooms: parseInt(formData.get('bedrooms')) || 0,
        bathrooms: parseInt(formData.get('bathrooms')) || 0,
        area: parseInt(formData.get('area')) || 0,
        operation: formData.get('operation'),
        status: formData.get('status'),
        description: formData.get('description'),
        mainImage: mainImage,
        images: propertyImages,
        video: video,
        image: mainImage || (propertyImages.length > 0 ? propertyImages[0] : 'https://via.placeholder.com/400x300?text=Sin+Imagen')
    };
    
    // Validation
    if (!propertyData.title || !propertyData.type || !propertyData.price || !propertyData.currency || !propertyData.province || !propertyData.city || !propertyData.operation || !propertyData.status) {
        showMessage('Por favor complete todos los campos requeridos', 'error');
        return;
    }
    
    if (!mainImage) {
        showMessage('La imagen principal es requerida', 'error');
        return;
    }
    
    if (propertyData.price <= 0) {
        showMessage('El precio debe ser mayor a 0', 'error');
        return;
    }
    
    if (editingPropertyId) {
        // Update existing property
        const propertyIndex = properties.findIndex(p => p.id === editingPropertyId);
        if (propertyIndex !== -1) {
            properties[propertyIndex] = {
                ...properties[propertyIndex],
                ...propertyData,
                updated_at: new Date().toISOString()
            };
            showMessage('Propiedad actualizada exitosamente', 'success');
        }
    } else {
        // Create new property
        const newProperty = {
            id: Date.now(),
            ...propertyData,
            agent_id: currentUser ? currentUser.id : 1,
            agent_name: currentUser ? currentUser.fullname : 'Agente',
            created_at: new Date().toISOString()
        };
        properties.push(newProperty);
        showMessage('Propiedad creada exitosamente', 'success');
    }
    
    // Save all properties to localStorage (including other agents' properties)
    const allProperties = JSON.parse(localStorage.getItem('inmobiliariaProperties') || '[]');
    
    if (editingPropertyId) {
        // Update existing property in the full list
        const allPropertyIndex = allProperties.findIndex(p => p.id === editingPropertyId);
        if (allPropertyIndex !== -1) {
            allProperties[allPropertyIndex] = properties.find(p => p.id === editingPropertyId);
        }
    } else {
        // Add new property to the full list
        const newProperty = properties[properties.length - 1];
        allProperties.push(newProperty);
    }
    
    localStorage.setItem('inmobiliariaProperties', JSON.stringify(allProperties));
    
    // Reload properties to get the filtered view
    loadProperties();
    renderProperties();
    updateStats();
    closeModal();
}

// Filter properties
function filterProperties() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const typeFilter = document.getElementById('type-filter').value;
    const provinceFilter = document.getElementById('province-filter').value;
    const operationFilter = document.getElementById('operation-filter').value;
    const statusFilter = document.getElementById('status-filter').value;
    
    let filteredProperties = properties;
    
    // Apply search filter
    if (searchTerm) {
        filteredProperties = filteredProperties.filter(property => 
            property.title.toLowerCase().includes(searchTerm) ||
            property.location.toLowerCase().includes(searchTerm) ||
            property.description.toLowerCase().includes(searchTerm) ||
            (property.city && property.city.toLowerCase().includes(searchTerm)) ||
            (property.province && property.province.toLowerCase().includes(searchTerm))
        );
    }
    
    // Apply type filter
    if (typeFilter) {
        filteredProperties = filteredProperties.filter(property => property.type === typeFilter);
    }
    
    // Apply province filter
    if (provinceFilter) {
        filteredProperties = filteredProperties.filter(property => property.province === provinceFilter);
    }
    
    // Apply operation filter
    if (operationFilter) {
        filteredProperties = filteredProperties.filter(property => property.operation === operationFilter);
    }
    
    // Apply status filter
    if (statusFilter) {
        filteredProperties = filteredProperties.filter(property => property.status === statusFilter);
    }
    
    renderProperties(filteredProperties);
}

// Clear filters
function clearFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('type-filter').value = '';
    document.getElementById('province-filter').value = '';
    document.getElementById('operation-filter').value = '';
    document.getElementById('status-filter').value = '';
    renderProperties();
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
