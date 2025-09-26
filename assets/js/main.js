// Main JavaScript for Inmobiliaria Merctel

// Global variables
let currentUser = null;
let properties = [];
let filteredProperties = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadFeaturedProperties();
    setupEventListeners();
    initializeLanguageAndCurrency();
});

// Initialize the application
function initializeApp() {
    // Check if user is logged in
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
        updateUserInterface();
    }
    
    // Load saved filters
    loadSavedFilters();
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Advanced filters toggle
    const advancedFiltersToggle = document.getElementById('advanced-filters-toggle');
    const advancedFilters = document.getElementById('advanced-filters');
    
    if (advancedFiltersToggle && advancedFilters) {
        advancedFiltersToggle.addEventListener('click', function() {
            advancedFilters.classList.toggle('hidden');
            const icon = this.querySelector('i');
            
            if (advancedFilters.classList.contains('hidden')) {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            } else {
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
            }
        });
    }
    
    // Price range slider
    setupPriceRangeSlider();
    
    // Bed/Bath filter buttons
    setupBedBathFilters();
    
    // Reset filters
    const resetFiltersBtn = document.getElementById('reset-filters');
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', resetFilters);
    }
    
    // Search button
    const searchButton = document.getElementById('search-button');
    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }
    
    // Newsletter form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubscription);
    }
    
    // WhatsApp button
    const whatsappButton = document.getElementById('whatsapp-button');
    if (whatsappButton) {
        whatsappButton.addEventListener('click', function() {
            window.open('https://wa.me/18091234567', '_blank');
        });
    }
    
    // Vendor menu functionality
    setupVendorMenu();
}

// Setup price range slider
function setupPriceRangeSlider() {
    const priceRange = document.getElementById('price-range');
    const minPrice = document.getElementById('min-price');
    const maxPrice = document.getElementById('max-price');
    
    if (!priceRange || !minPrice || !maxPrice) return;
    
    // Update background gradient for range slider
    function updateRangeBackground() {
        const value = ((priceRange.value - priceRange.min) / (priceRange.max - priceRange.min)) * 100;
        priceRange.style.backgroundImage = `linear-gradient(to right, #3b82f6 ${value}%, #ddd ${value}%)`;
    }
    
    priceRange.addEventListener('input', function() {
        updateRangeBackground();
        maxPrice.value = this.value;
    });
    
    minPrice.addEventListener('change', function() {
        if (parseInt(this.value) > parseInt(maxPrice.value)) {
            this.value = maxPrice.value;
        }
    });
    
    maxPrice.addEventListener('change', function() {
        if (parseInt(this.value) < parseInt(minPrice.value)) {
            this.value = minPrice.value;
        }
        priceRange.value = this.value;
        updateRangeBackground();
    });
    
    // Initialize range slider
    updateRangeBackground();
}

// Setup bed/bath filters
function setupBedBathFilters() {
    document.querySelectorAll('.bed-btn, .bath-btn').forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all siblings
            this.parentElement.querySelectorAll('button').forEach(btn => {
                btn.classList.remove('bg-blue-600', 'text-white');
                btn.classList.add('bg-gray-200', 'text-gray-800');
            });
            
            // Add active class to clicked button
            this.classList.remove('bg-gray-200', 'text-gray-800');
            this.classList.add('bg-blue-600', 'text-white');
        });
    });
}

// Reset filters
function resetFilters() {
    document.getElementById('keyword').value = '';
    document.getElementById('location').value = '';
    document.getElementById('propertyType').value = '';
    document.getElementById('min-price').value = '';
    document.getElementById('max-price').value = '';
    
    const priceRange = document.getElementById('price-range');
    if (priceRange) {
        priceRange.value = 0;
        const value = ((priceRange.value - priceRange.min) / (priceRange.max - priceRange.min)) * 100;
        priceRange.style.backgroundImage = `linear-gradient(to right, #3b82f6 ${value}%, #ddd ${value}%)`;
    }
    
    document.querySelectorAll('input[name="feature"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Reset bed/bath buttons
    document.querySelectorAll('.bed-btn, .bath-btn').forEach((btn, index) => {
        if (index % 5 === 0 || index % 4 === 0) { // First button in each group
            btn.classList.remove('bg-gray-200', 'text-gray-800');
            btn.classList.add('bg-blue-600', 'text-white');
        } else {
            btn.classList.remove('bg-blue-600', 'text-white');
            btn.classList.add('bg-gray-200', 'text-gray-800');
        }
    });
}

// Perform search
function performSearch() {
    const filters = {
        keyword: document.getElementById('keyword').value,
        location: document.getElementById('location').value,
        propertyType: document.getElementById('propertyType').value,
        minPrice: document.getElementById('min-price').value,
        maxPrice: document.getElementById('max-price').value,
        bedrooms: getSelectedBedrooms(),
        bathrooms: getSelectedBathrooms(),
        features: getSelectedFeatures()
    };
    
    // Save filters to localStorage
    localStorage.setItem('propertyFilters', JSON.stringify(filters));
    
    // Redirect to properties page with filters
    const queryParams = new URLSearchParams();
    Object.keys(filters).forEach(key => {
        if (filters[key]) {
            queryParams.append(key, filters[key]);
        }
    });
    
    window.location.href = `propiedades.html?${queryParams.toString()}`;
}

// Get selected bedrooms
function getSelectedBedrooms() {
    const selectedBtn = document.querySelector('.bed-btn.bg-blue-600');
    return selectedBtn ? selectedBtn.getAttribute('data-value') : 'any';
}

// Get selected bathrooms
function getSelectedBathrooms() {
    const selectedBtn = document.querySelector('.bath-btn.bg-blue-600');
    return selectedBtn ? selectedBtn.getAttribute('data-value') : 'any';
}

// Get selected features
function getSelectedFeatures() {
    const features = [];
    document.querySelectorAll('input[name="feature"]:checked').forEach(checkbox => {
        features.push(checkbox.value);
    });
    return features;
}

// Load saved filters
function loadSavedFilters() {
    const savedFilters = localStorage.getItem('propertyFilters');
    
    if (savedFilters) {
        const filters = JSON.parse(savedFilters);
        
        document.getElementById('keyword').value = filters.keyword || '';
        document.getElementById('location').value = filters.location || '';
        document.getElementById('propertyType').value = filters.propertyType || '';
        document.getElementById('min-price').value = filters.minPrice || '';
        document.getElementById('max-price').value = filters.maxPrice || '';
        
        // Restore more filters as needed
    }
}

// Load featured properties
async function loadFeaturedProperties() {
    const container = document.getElementById('featured-properties');
    if (!container) return;
    
    try {
        // Load real properties from localStorage
        const savedProperties = localStorage.getItem('inmobiliariaProperties');
        let allProperties = savedProperties ? JSON.parse(savedProperties) : [];
        
        // If no properties exist, show sample data
        if (allProperties.length === 0) {
            allProperties = [
                {
                    id: 1,
                    title: "Villa de Lujo en Punta Cana",
                    price: 2500000,
                    currency: "DOP",
                    location: "Punta Cana, La Altagracia",
                    bedrooms: 4,
                    bathrooms: 3,
                    area: 250,
                    type: "villas",
                    operation: "venta",
                    status: "disponible",
                    image: "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg",
                    mainImage: "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg",
                    description: "Hermosa villa de lujo con vista al mar en Punta Cana"
                },
                {
                    id: 2,
                    title: "Apartamento Moderno en Santo Domingo",
                    price: 1200000,
                    currency: "DOP",
                    location: "Piantini, Distrito Nacional",
                    bedrooms: 2,
                    bathrooms: 2,
                    area: 85,
                    type: "apartamento",
                    operation: "venta",
                    status: "vendido",
                    image: "https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg",
                    mainImage: "https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg",
                    description: "Apartamento moderno en zona exclusiva de Piantini"
                },
                {
                    id: 3,
                    title: "Casa Familiar en Santiago",
                    price: 25000,
                    currency: "DOP",
                    location: "La Vega, Santiago",
                    bedrooms: 3,
                    bathrooms: 2,
                    area: 120,
                    type: "casa",
                    operation: "alquiler",
                    status: "alquilada",
                    image: "https://cdn.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg",
                    mainImage: "https://cdn.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg",
                    description: "Casa familiar ideal para alquiler mensual"
                },
                {
                    id: 4,
                    title: "Penthouse de Lujo en Puerto Plata",
                    price: 150,
                    currency: "USD",
                    location: "Playa Dorada, Puerto Plata",
                    bedrooms: 2,
                    bathrooms: 2,
                    area: 95,
                    type: "penthouses",
                    operation: "airbnb",
                    status: "disponible",
                    image: "https://cdn.pixabay.com/photo/2015/10/20/18/57/furniture-998265_1280.jpg",
                    mainImage: "https://cdn.pixabay.com/photo/2015/10/20/18/57/furniture-998265_1280.jpg",
                    description: "Penthouse de lujo para Airbnb con vista al mar"
                }
            ];
        }
        
        // Show only available properties (limit to 8 for featured section)
        const availableProperties = allProperties.filter(p => p.status === 'disponible').slice(0, 8);
        
        container.innerHTML = '';
        
        if (availableProperties.length === 0) {
            container.innerHTML = '<p class="text-center text-gray-500 col-span-full">No hay propiedades disponibles en este momento.</p>';
            return;
        }
        
        availableProperties.forEach(property => {
            const propertyCard = createPropertyCard(property);
            container.appendChild(propertyCard);
        });
        
    } catch (error) {
        console.error('Error loading featured properties:', error);
        container.innerHTML = '<p class="text-center text-gray-500 col-span-full">Error al cargar las propiedades destacadas.</p>';
    }
}

// Create property card
function createPropertyCard(property) {
    const card = document.createElement('div');
    card.className = 'property-card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg cursor-pointer';
    card.setAttribute('data-id', property.id);
    
    // Get currency symbol and format price
    const currencySymbol = property.currency === 'USD' ? '$' : 'RD$';
    let priceDisplay = '';
    let priceSecondary = '';
    
    if (property.operation === 'alquiler') {
        priceDisplay = `${currencySymbol}${property.price.toLocaleString()}/mes`;
        // Show secondary currency
        if (property.currency === 'DOP') {
            const usdPrice = Math.round(property.price / 58.5);
            priceSecondary = `$${usdPrice.toLocaleString()} USD/mes`;
        } else {
            const dopPrice = Math.round(property.price * 58.5);
            priceSecondary = `RD$${dopPrice.toLocaleString()}/mes`;
        }
    } else if (property.operation === 'airbnb') {
        priceDisplay = `${currencySymbol}${property.price.toLocaleString()}/noche`;
        // Show secondary currency
        if (property.currency === 'DOP') {
            const usdPrice = Math.round(property.price / 58.5);
            priceSecondary = `$${usdPrice.toLocaleString()} USD/noche`;
        } else {
            const dopPrice = Math.round(property.price * 58.5);
            priceSecondary = `RD$${dopPrice.toLocaleString()}/noche`;
        }
    } else {
        priceDisplay = `${currencySymbol}${property.price.toLocaleString()}`;
        // Show secondary currency
        if (property.currency === 'DOP') {
            const usdPrice = Math.round(property.price / 58.5);
            priceSecondary = `$${usdPrice.toLocaleString()} USD`;
        } else {
            const dopPrice = Math.round(property.price * 58.5);
            priceSecondary = `RD$${dopPrice.toLocaleString()}`;
        }
    }
    
    // Get status colors and text
    const statusColors = {
        'disponible': 'bg-green-500',
        'vendido': 'bg-red-500',
        'alquilada': 'bg-yellow-500',
        'reservada': 'bg-orange-500'
    };
    
    const operationColors = {
        'venta': 'bg-blue-500',
        'alquiler': 'bg-orange-500',
        'airbnb': 'bg-pink-500'
    };
    
    const operationTexts = {
        'venta': 'Venta',
        'alquiler': 'Alquiler',
        'airbnb': 'Airbnb'
    };
    
    const typeColors = {
        'casa': 'bg-green-100 text-green-800',
        'apartamento': 'bg-blue-100 text-blue-800',
        'villas': 'bg-purple-100 text-purple-800',
        'penthouses': 'bg-purple-100 text-purple-800',
        'locales': 'bg-yellow-100 text-yellow-800',
        'oficinas': 'bg-indigo-100 text-indigo-800',
        'terreno': 'bg-gray-100 text-gray-800',
        'fincas': 'bg-green-100 text-green-800',
        'nave': 'bg-gray-100 text-gray-800',
        'negocios': 'bg-yellow-100 text-yellow-800',
        'modulos': 'bg-blue-100 text-blue-800',
        'townhouse': 'bg-green-100 text-green-800',
        'loft': 'bg-purple-100 text-purple-800'
    };
    
    const statusColor = statusColors[property.status] || 'bg-gray-500';
    const operationColor = operationColors[property.operation] || 'bg-gray-500';
    const typeColor = typeColors[property.type] || 'bg-gray-100 text-gray-800';
    
    card.innerHTML = `
        <div class="relative h-48">
            <img src="${property.mainImage || property.image}" alt="${property.title}" class="w-full h-full object-cover">
            <div class="absolute top-4 left-4 ${statusColor} text-white px-3 py-1 rounded-full text-sm font-medium">
                ${property.status.charAt(0).toUpperCase() + property.status.slice(1)}
            </div>
            <div class="absolute top-4 right-4 bg-white text-gray-600 p-2 rounded-full">
                <i class="fas fa-heart"></i>
            </div>
            <div class="absolute bottom-4 left-4 ${operationColor} text-white px-3 py-1 rounded-full text-sm font-medium">
                ${operationTexts[property.operation] || property.operation}
            </div>
        </div>
        <div class="p-6">
            <h3 class="text-xl font-bold text-gray-800 mb-2">${property.title}</h3>
            <p class="text-gray-600 mb-2">
                <i class="fas fa-map-marker-alt mr-2"></i>${property.location}
            </p>
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-4 text-sm text-gray-600">
                    <span><i class="fas fa-bed mr-1"></i>${property.bedrooms || property.bedrooms}</span>
                    <span><i class="fas fa-bath mr-1"></i>${property.bathrooms || property.bathrooms}</span>
                    <span><i class="fas fa-ruler-combined mr-1"></i>${property.area || property.size}m²</span>
                </div>
                <div class="text-right">
                    <p class="text-2xl font-bold text-blue-600">${priceDisplay}</p>
                    <p class="text-sm text-gray-500">${priceSecondary}</p>
                </div>
            </div>
            <div class="mb-4">
                <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${typeColor}">
                    ${property.type.charAt(0).toUpperCase() + property.type.slice(1)}
                </span>
            </div>
            <button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                Ver Detalles
            </button>
        </div>
    `;
    
    card.addEventListener('click', function() {
        showPropertyModal(property);
    });
    
    return card;
}

// Show property modal
function showPropertyModal(property) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('property-modal');
    if (!modal) {
        modal = createPropertyModal();
        document.body.appendChild(modal);
    }
    
    // Update modal content
    updatePropertyModal(property);
    
    // Show modal
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Create property modal
function createPropertyModal() {
    const modal = document.createElement('div');
    modal.id = 'property-modal';
    modal.className = 'hidden fixed inset-0 z-50 overflow-y-auto';
    
    modal.innerHTML = `
        <div class="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div class="fixed inset-0 transition-opacity overlay">
                <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            
            <span class="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
            
            <div class="inline-block align-bottom bg-white rounded-lg shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
                <div class="absolute top-0 right-0 pt-4 pr-4">
                    <button id="close-modal" class="text-gray-400 hover:text-gray-500 focus:outline-none">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                <div class="rounded-lg overflow-hidden">
                    <div class="swiper property-swiper h-80">
                        <div class="swiper-wrapper" id="modal-swiper-wrapper">
                        </div>
                        <div class="swiper-pagination"></div>
                        <div class="swiper-button-next"></div>
                        <div class="swiper-button-prev"></div>
                    </div>
                    
                    <div class="p-6">
                        <div class="flex justify-between items-start">
                            <div>
                                <h2 class="text-2xl font-bold mb-2" id="modal-property-title"></h2>
                                <div class="flex items-center text-gray-500 mb-4">
                                    <i class="fas fa-map-marker-alt mr-1"></i>
                                    <span id="modal-property-location"></span>
                                </div>
                            </div>
                            <div>
                                <p class="text-blue-600 font-bold text-2xl" id="modal-property-price"></p>
                                <span class="bg-blue-600 text-white px-2 py-1 rounded text-sm font-medium" id="modal-property-status"></span>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-3 gap-4 mb-6 border-t border-b border-gray-200 py-4 my-4">
                            <div class="text-center">
                                <p class="text-gray-500 text-sm">Dormitorios</p>
                                <p class="font-bold text-lg flex items-center justify-center">
                                    <i class="fas fa-bed mr-2 text-blue-600"></i>
                                    <span id="modal-property-bedrooms"></span>
                                </p>
                            </div>
                            <div class="text-center">
                                <p class="text-gray-500 text-sm">Baños</p>
                                <p class="font-bold text-lg flex items-center justify-center">
                                    <i class="fas fa-bath mr-2 text-blue-600"></i>
                                    <span id="modal-property-bathrooms"></span>
                                </p>
                            </div>
                            <div class="text-center">
                                <p class="text-gray-500 text-sm">Superficie</p>
                                <p class="font-bold text-lg flex items-center justify-center">
                                    <i class="fas fa-ruler-combined mr-2 text-blue-600"></i>
                                    <span id="modal-property-size"></span>
                                </p>
                            </div>
                        </div>
                        
                        <div class="mb-6">
                            <h3 class="font-bold text-lg mb-2">Descripción</h3>
                            <p class="text-gray-700" id="modal-property-description">
                                Propiedad en excelente ubicación con todas las comodidades necesarias para una vida cómoda y moderna.
                            </p>
                        </div>
                        
                        <div class="mb-6">
                            <h3 class="font-bold text-lg mb-2">Características</h3>
                            <div class="grid grid-cols-2 md:grid-cols-3 gap-2" id="modal-property-features">
                            </div>
                        </div>
                        
                        <div class="flex justify-between items-center">
                            <div class="text-gray-700">
                                <p><strong>Año de construcción:</strong> <span id="modal-property-year">2020</span></p>
                                <p><strong>Referencia:</strong> <span id="modal-property-reference">PROP-${Math.random().toString(36).substr(2, 6).toUpperCase()}</span></p>
                            </div>
                            <button id="request-visit-button" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-md transition-colors flex items-center">
                                <i class="fas fa-calendar-alt mr-2"></i>
                                Solicitar visita
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add event listeners
    modal.querySelector('#close-modal').addEventListener('click', function() {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    });
    
    modal.querySelector('#request-visit-button').addEventListener('click', function() {
        showVisitRequestModal();
    });
    
    return modal;
}

// Update property modal content
function updatePropertyModal(property) {
    const currencySymbol = property.currency === 'USD' ? '$' : 'RD$';
    const priceDisplay = property.status === 'rent' ? `${currencySymbol}${property.price.toLocaleString()}/mes` : `${currencySymbol}${property.price.toLocaleString()}`;
    const statusText = property.status === 'rent' ? 'Alquiler' : 'Venta';
    
    document.getElementById('modal-property-title').textContent = property.title;
    document.getElementById('modal-property-location').textContent = property.location;
    document.getElementById('modal-property-price').textContent = priceDisplay;
    document.getElementById('modal-property-status').textContent = statusText;
    document.getElementById('modal-property-bedrooms').textContent = property.bedrooms;
    document.getElementById('modal-property-bathrooms').textContent = property.bathrooms;
    document.getElementById('modal-property-size').textContent = `${property.size} m²`;
    
    // Update features
    const featuresContainer = document.getElementById('modal-property-features');
    featuresContainer.innerHTML = '';
    property.features.forEach(feature => {
        const featureDiv = document.createElement('div');
        featureDiv.className = 'flex items-center';
        featureDiv.innerHTML = `
            <i class="fas fa-check text-green-500 mr-2"></i>
            <span>${feature}</span>
        `;
        featuresContainer.appendChild(featureDiv);
    });
    
    // Update swiper images
    const swiperWrapper = document.getElementById('modal-swiper-wrapper');
    swiperWrapper.innerHTML = `
        <div class="swiper-slide">
            <img src="${property.image}" alt="${property.title}">
        </div>
    `;
    
    // Initialize swiper if not already initialized
    if (!window.propertySwiper) {
        window.propertySwiper = new Swiper('.property-swiper', {
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            loop: true,
        });
    }
}

// Show visit request modal
function showVisitRequestModal() {
    // Close property modal
    const propertyModal = document.getElementById('property-modal');
    if (propertyModal) {
        propertyModal.classList.add('hidden');
    }
    
    // Create and show visit request modal
    const modal = createVisitRequestModal();
    document.body.appendChild(modal);
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Create visit request modal
function createVisitRequestModal() {
    const modal = document.createElement('div');
    modal.id = 'visit-request-modal';
    modal.className = 'hidden fixed inset-0 z-50 overflow-y-auto';
    
    modal.innerHTML = `
        <div class="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div class="fixed inset-0 transition-opacity overlay">
                <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            
            <span class="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
            
            <div class="inline-block align-bottom bg-white rounded-lg shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                <div class="absolute top-0 right-0 pt-4 pr-4">
                    <button id="close-visit-modal" class="text-gray-400 hover:text-gray-500 focus:outline-none">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
                
                <div class="p-6">
                    <h2 class="text-2xl font-bold mb-1">Solicitar visita</h2>
                    <p class="text-gray-600 mb-4" id="visit-property-title">Propiedad seleccionada</p>
                    
                    <form id="visit-form">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1" for="visit-name">Nombre completo*</label>
                                <input type="text" id="visit-name" name="name" class="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1" for="visit-email">Correo electrónico*</label>
                                <input type="email" id="visit-email" name="email" class="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50" required>
                            </div>
                        </div>
                        
                        <div class="mb-4">
                            <label class="block text-sm font-medium text-gray-700 mb-1" for="visit-phone">Teléfono*</label>
                            <input type="tel" id="visit-phone" name="phone" class="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50" required>
                        </div>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1" for="visit-date">Fecha preferida*</label>
                                <input type="date" id="visit-date" name="date" class="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50" required>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1" for="visit-time">Hora preferida*</label>
                                <select id="visit-time" name="time" class="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50" required>
                                    <option value="">Seleccionar hora</option>
                                    <option value="10:00">10:00</option>
                                    <option value="11:00">11:00</option>
                                    <option value="12:00">12:00</option>
                                    <option value="13:00">13:00</option>
                                    <option value="16:00">16:00</option>
                                    <option value="17:00">17:00</option>
                                    <option value="18:00">18:00</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="mb-4">
                            <label class="block text-sm font-medium text-gray-700 mb-1" for="visit-message">Mensaje</label>
                            <textarea id="visit-message" name="message" rows="3" class="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"></textarea>
                        </div>
                        
                        <div class="mb-6">
                            <label class="custom-checkbox">
                                <input type="checkbox" name="privacy" required>
                                <span class="checkmark"></span>
                                <span class="text-sm">Acepto la <a href="#" class="text-blue-600 hover:underline">política de privacidad</a> y el tratamiento de mis datos.*</span>
                            </label>
                        </div>
                        
                        <div class="flex justify-end">
                            <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-md transition-colors">
                                Enviar solicitud
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    // Add event listeners
    modal.querySelector('#close-visit-modal').addEventListener('click', function() {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
        modal.remove();
    });
    
    modal.querySelector('#visit-form').addEventListener('submit', function(e) {
        e.preventDefault();
        handleVisitRequest(this);
    });
    
    return modal;
}

// Handle visit request
function handleVisitRequest(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Simple validation
    if (!data.name || !data.email || !data.phone || !data.date || !data.time) {
        alert('Por favor complete todos los campos obligatorios.');
        return;
    }
    
    // Simulate API call
    console.log('Visit request data:', data);
    
    // Show success message
    showSuccessMessage('¡Solicitud enviada con éxito! Nos pondremos en contacto contigo lo antes posible.');
    
    // Close modal
    const modal = document.getElementById('visit-request-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
        modal.remove();
    }
}

// Handle newsletter subscription
function handleNewsletterSubscription(e) {
    e.preventDefault();
    
    const email = document.getElementById('newsletter-email').value;
    if (!email) {
        alert('Por favor ingrese su correo electrónico.');
        return;
    }
    
    // Simulate API call
    console.log('Newsletter subscription:', email);
    
    showSuccessMessage('¡Gracias por suscribirte a nuestro boletín!');
    
    // Reset form
    document.getElementById('newsletter-form').reset();
}

// Show success message
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 fade-in';
    successDiv.textContent = message;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}

// Initialize language and currency
function initializeLanguageAndCurrency() {
    // Language selector
    const languageSelector = document.getElementById('language-selector');
    if (languageSelector) {
        languageSelector.value = localStorage.getItem('preferredLanguage') || 'es';
        languageSelector.addEventListener('change', function() {
            localStorage.setItem('preferredLanguage', this.value);
            // In a real app, you would reload translations here
        });
    }
    
    // Currency selector
    const currencySelector = document.getElementById('currency-selector');
    if (currencySelector) {
        currencySelector.value = localStorage.getItem('preferredCurrency') || 'dop';
        currencySelector.addEventListener('change', function() {
            localStorage.setItem('preferredCurrency', this.value);
            // In a real app, you would update prices here
        });
    }
}

// Setup vendor menu
function setupVendorMenu() {
    const vendorMenuLink = document.getElementById('vendor-menu-link');
    const mobileVendorMenuLink = document.getElementById('mobile-vendor-menu-link');
    
    if (vendorMenuLink) {
        vendorMenuLink.addEventListener('click', function() {
            const isLoggedIn = localStorage.getItem('vendorLoggedIn') === 'true';
            if (isLoggedIn) {
                window.location.href = 'dashboard.html';
            } else {
                window.location.href = 'login.html';
            }
        });
    }
    
    if (mobileVendorMenuLink) {
        mobileVendorMenuLink.addEventListener('click', function() {
            // Close mobile menu
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenu) {
                mobileMenu.classList.add('hidden');
            }
            
            const isLoggedIn = localStorage.getItem('vendorLoggedIn') === 'true';
            if (isLoggedIn) {
                window.location.href = 'dashboard.html';
            } else {
                window.location.href = 'login.html';
            }
        });
    }
}

// Update user interface based on login status
function updateUserInterface() {
    if (currentUser) {
        // Update UI elements based on user role
        const vendorMenuLink = document.getElementById('vendor-menu-link');
        if (vendorMenuLink) {
            vendorMenuLink.textContent = currentUser.role === 'admin' ? 'Admin' : 'Mi Panel';
        }
    }
}

// Utility functions
function formatCurrency(amount, currency = 'USD') {
    const symbol = currency === 'USD' ? '$' : 'RD$';
    return `${symbol}${amount.toLocaleString()}`;
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Export functions for use in other modules
window.InmobiliariaMerctel = {
    showPropertyModal,
    showSuccessMessage,
    formatCurrency,
    formatDate
};

