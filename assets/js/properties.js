// Properties JavaScript for Inmobiliaria Merctel

// Global variables
let properties = [];
let filteredProperties = [];
let currentPage = 1;
let itemsPerPage = 12;
let currentView = 'grid';

// Initialize properties page
document.addEventListener('DOMContentLoaded', function() {
    initializePropertiesPage();
    setupEventListeners();
    loadProperties();
});

// Initialize properties page
function initializePropertiesPage() {
    // Check URL parameters for filters
    const urlParams = new URLSearchParams(window.location.search);
    applyUrlFilters(urlParams);
    
    // Initialize language and currency
    initializeLanguageAndCurrency();
}

// Setup event listeners
function setupEventListeners() {
    // Sort select
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSort);
    }
    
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
    
    // View switcher
    setupViewSwitcher();
    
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
    
    // Property modal
    setupPropertyModal();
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

// Setup view switcher
function setupViewSwitcher() {
    const gridViewBtn = document.getElementById('grid-view');
    const listViewBtn = document.getElementById('list-view');
    
    if (gridViewBtn) {
        gridViewBtn.addEventListener('click', function() {
            switchView('grid');
        });
    }
    
    if (listViewBtn) {
        listViewBtn.addEventListener('click', function() {
            switchView('list');
        });
    }
}

// Switch view
function switchView(view) {
    currentView = view;
    const container = document.getElementById('properties-container');
    const gridViewBtn = document.getElementById('grid-view');
    const listViewBtn = document.getElementById('list-view');
    
    if (view === 'grid') {
        container.classList.remove('grid-cols-1');
        container.classList.add('grid-cols-1', 'md:grid-cols-2');
        
        gridViewBtn.classList.remove('bg-white', 'text-gray-600');
        gridViewBtn.classList.add('bg-blue-600', 'text-white');
        
        listViewBtn.classList.remove('bg-blue-600', 'text-white');
        listViewBtn.classList.add('bg-white', 'text-gray-600');
    } else {
        container.classList.remove('md:grid-cols-2');
        container.classList.add('grid-cols-1');
        
        listViewBtn.classList.remove('bg-white', 'text-gray-600');
        listViewBtn.classList.add('bg-blue-600', 'text-white');
        
        gridViewBtn.classList.remove('bg-blue-600', 'text-white');
        gridViewBtn.classList.add('bg-white', 'text-gray-600');
    }
    
    renderProperties();
}

// Setup property modal
function setupPropertyModal() {
    const closeModalBtn = document.getElementById('close-modal');
    const requestVisitBtn = document.getElementById('request-visit-button');
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            closePropertyModal();
        });
    }
    
    if (requestVisitBtn) {
        requestVisitBtn.addEventListener('click', function() {
            showVisitRequestModal();
        });
    }
}

// Load properties
async function loadProperties() {
    try {
        // Load real properties from localStorage
        const savedProperties = localStorage.getItem('inmobiliariaProperties');
        let allProperties = savedProperties ? JSON.parse(savedProperties) : [];
        
        // If no properties exist, show sample data
        if (allProperties.length === 0) {
            allProperties = [
                {
                    id: 1,
                    title: "Apartamento moderno en Santo Domingo",
                    price: 275000,
                    currency: "USD",
                    location: "Piantini, Santo Domingo",
                    bedrooms: 2,
                    bathrooms: 2,
                    area: 85,
                    type: "apartamento",
                    operation: "venta",
                    status: "disponible",
                    image: "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg",
                    mainImage: "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg",
                    images: [
                        "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg",
                        "https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg",
                        "https://cdn.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg"
                    ],
                    features: ["aire acondicionado", "ascensor", "amueblado", "terraza"],
                    description: "Hermoso apartamento moderno ubicado en el corazón del prestigioso barrio de Piantini. Esta propiedad recientemente renovada cuenta con acabados de alta calidad, amplio salón con abundante luz natural, cocina completamente equipada con electrodomésticos de alta gama, y dos dormitorios espaciosos con armarios empotrados.",
                    year: 2020,
                    reference: "PROP-001"
                },
                {
                    id: 2,
                    title: "Casa con jardín en Santiago",
                    price: 1800,
                    currency: "USD",
                    location: "Santiago Centro",
                    bedrooms: 4,
                    bathrooms: 3,
                    area: 180,
                    type: "casa",
                    operation: "alquiler",
                    status: "disponible",
                    image: "https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg",
                    mainImage: "https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg",
                    images: [
                        "https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg",
                        "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg"
                    ],
                    features: ["jardín", "garaje", "piscina", "aire acondicionado"],
                    description: "Encantadora casa familiar con amplio jardín y piscina privada. Perfecta para familias que buscan espacio y comodidad. La propiedad cuenta con cuatro dormitorios, tres baños completos, cocina amplia y sala de estar con acceso directo al jardín.",
                    year: 2018,
                    reference: "PROP-002"
                },
                {
                    id: 3,
                    title: "Villa de lujo en Punta Cana",
                    price: 1250000,
                    currency: "USD",
                    location: "Punta Cana Resort",
                    bedrooms: 5,
                    bathrooms: 4,
                    area: 350,
                    type: "villas",
                    operation: "venta",
                    status: "disponible",
                    image: "https://cdn.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg",
                    mainImage: "https://cdn.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg",
                    images: [
                        "https://cdn.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg",
                        "https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg",
                        "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg"
                    ],
                    features: ["piscina", "jardín", "garaje", "terraza", "aire acondicionado", "amueblado"],
                    description: "Exclusiva villa de lujo en el prestigioso resort de Punta Cana. Esta propiedad de ensueño ofrece vistas panorámicas al mar Caribe, cinco dormitorios en suite, cocina gourmet completamente equipada, sala de estar de doble altura y amplias terrazas con piscina infinity.",
                    year: 2021,
                    reference: "PROP-003"
                },
                {
                    id: 4,
                    title: "Ático con terraza en La Romana",
                    price: 320000,
                    currency: "USD",
                    location: "La Romana Centro",
                    bedrooms: 3,
                    bathrooms: 2,
                    area: 110,
                    type: "penthouses",
                    operation: "venta",
                    status: "disponible",
                    image: "https://cdn.pixabay.com/photo/2017/03/22/17/39/kitchen-2165756_1280.jpg",
                    mainImage: "https://cdn.pixabay.com/photo/2017/03/22/17/39/kitchen-2165756_1280.jpg",
                    images: [
                        "https://cdn.pixabay.com/photo/2017/03/22/17/39/kitchen-2165756_1280.jpg",
                        "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg"
                    ],
                    features: ["terraza", "aire acondicionado", "ascensor", "vista al mar"],
                    description: "Moderno ático con terraza privada y vistas espectaculares al mar. Esta propiedad de última generación cuenta con tres dormitorios, dos baños completos, cocina moderna con isla central y una terraza privada perfecta para disfrutar del clima caribeño.",
                    year: 2022,
                    reference: "PROP-004"
                },
                {
                    id: 5,
                    title: "Casa colonial en Puerto Plata",
                    price: 95000,
                    currency: "USD",
                    location: "Puerto Plata Centro",
                    bedrooms: 3,
                    bathrooms: 2,
                    area: 120,
                    type: "casa",
                    operation: "venta",
                    status: "disponible",
                    image: "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg",
                    mainImage: "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg",
                    images: [
                        "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg",
                        "https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg"
                    ],
                    features: ["patio", "garaje", "aire acondicionado"],
                    description: "Encantadora casa colonial restaurada en el centro histórico de Puerto Plata. Esta propiedad única combina el encanto histórico con comodidades modernas, incluyendo tres dormitorios, dos baños, patio central y garaje para un vehículo.",
                    year: 1950,
                    reference: "PROP-005"
                },
                {
                    id: 6,
                    title: "Apartamento ejecutivo en Santo Domingo",
                    price: 2200,
                    currency: "USD",
                    location: "Naco, Santo Domingo",
                    bedrooms: 2,
                    bathrooms: 2,
                    area: 95,
                    type: "apartamento",
                    operation: "alquiler",
                    status: "disponible",
                    image: "https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg",
                    mainImage: "https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg",
                    images: [
                        "https://cdn.pixabay.com/photo/2017/07/09/03/19/home-2486092_1280.jpg",
                        "https://cdn.pixabay.com/photo/2016/11/18/17/46/house-1836070_1280.jpg"
                    ],
                    features: ["aire acondicionado", "ascensor", "portero", "gimnasio"],
                    description: "Elegante apartamento ejecutivo en el exclusivo barrio de Naco. Perfecto para profesionales que buscan comodidad y ubicación estratégica. Incluye dos dormitorios, dos baños, cocina equipada y acceso a gimnasio y áreas comunes del edificio.",
                    year: 2019,
                    reference: "PROP-006"
                }
            ];
        }
        
        // Convert properties to the format expected by the page
        properties = allProperties.map(prop => ({
            id: prop.id,
            title: prop.title,
            price: prop.price,
            currency: prop.currency,
            location: prop.location,
            bedrooms: prop.bedrooms,
            bathrooms: prop.bathrooms,
            size: prop.area || prop.size,
            type: prop.type,
            status: prop.operation === 'alquiler' ? 'rent' : 'sale',
            operation: prop.operation,
            image: prop.mainImage || prop.image,
            mainImage: prop.mainImage || prop.image,
            images: prop.images || [prop.mainImage || prop.image],
            features: prop.features || [],
            description: prop.description || "Propiedad en excelente ubicación con todas las comodidades necesarias.",
            year: prop.year || 2020,
            reference: prop.reference || `PROP-${prop.id}`
        }));
        
        // Apply initial filters
        applyFilters();
        
    } catch (error) {
        console.error('Error loading properties:', error);
        showError('Error al cargar las propiedades');
    }
}

// Apply URL filters
function applyUrlFilters(urlParams) {
    if (urlParams.get('keyword')) {
        document.getElementById('keyword').value = urlParams.get('keyword');
    }
    if (urlParams.get('location')) {
        document.getElementById('location').value = urlParams.get('location');
    }
    if (urlParams.get('propertyType')) {
        document.getElementById('propertyType').value = urlParams.get('propertyType');
    }
    if (urlParams.get('minPrice')) {
        document.getElementById('min-price').value = urlParams.get('minPrice');
    }
    if (urlParams.get('maxPrice')) {
        document.getElementById('max-price').value = urlParams.get('maxPrice');
    }
    if (urlParams.get('bedrooms')) {
        const bedBtn = document.querySelector(`.bed-btn[data-value="${urlParams.get('bedrooms')}"]`);
        if (bedBtn) {
            bedBtn.click();
        }
    }
    if (urlParams.get('bathrooms')) {
        const bathBtn = document.querySelector(`.bath-btn[data-value="${urlParams.get('bathrooms')}"]`);
        if (bathBtn) {
            bathBtn.click();
        }
    }
    if (urlParams.get('features')) {
        const features = urlParams.get('features').split(',');
        features.forEach(feature => {
            const checkbox = document.querySelector(`input[name="feature"][value="${feature}"]`);
            if (checkbox) {
                checkbox.checked = true;
            }
        });
    }
}

// Apply filters
function applyFilters() {
    const keyword = document.getElementById('keyword').value.toLowerCase();
    const location = document.getElementById('location').value;
    const propertyType = document.getElementById('propertyType').value;
    const minPrice = parseInt(document.getElementById('min-price').value) || 0;
    const maxPrice = parseInt(document.getElementById('max-price').value) || Infinity;
    const bedrooms = getSelectedBedrooms();
    const bathrooms = getSelectedBathrooms();
    const features = getSelectedFeatures();
    
    filteredProperties = properties.filter(property => {
        const matchesKeyword = !keyword || 
            property.title.toLowerCase().includes(keyword) || 
            property.location.toLowerCase().includes(keyword) ||
            property.description.toLowerCase().includes(keyword);
        
        const matchesLocation = !location || property.location.toLowerCase().includes(location);
        const matchesType = !propertyType || property.type === propertyType;
        
        // Convert price to DOP for comparison
        const propertyPriceInDOP = property.currency === 'USD' ? property.price * 58.5 : property.price;
        const matchesPrice = propertyPriceInDOP >= minPrice && propertyPriceInDOP <= maxPrice;
        
        const matchesBedrooms = bedrooms === 'any' || property.bedrooms >= parseInt(bedrooms);
        const matchesBathrooms = bathrooms === 'any' || property.bathrooms >= parseInt(bathrooms);
        
        const matchesFeatures = features.length === 0 || 
            features.every(feature => property.features.includes(feature));
        
        return matchesKeyword && matchesLocation && matchesType && matchesPrice && 
               matchesBedrooms && matchesBathrooms && matchesFeatures;
    });
    
    renderProperties();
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

// Render properties
function renderProperties() {
    const container = document.getElementById('properties-container');
    const resultsCount = document.getElementById('results-count');
    
    if (!container) return;
    
    // Update results count
    if (resultsCount) {
        resultsCount.textContent = `${filteredProperties.length} propiedades encontradas`;
    }
    
    // Clear container
    container.innerHTML = '';
    
    if (filteredProperties.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-12">
                <i class="fas fa-search text-gray-400 text-6xl mb-4"></i>
                <h3 class="text-xl font-semibold text-gray-600 mb-2">No se encontraron propiedades</h3>
                <p class="text-gray-500">Intenta ajustar los filtros de búsqueda</p>
            </div>
        `;
        return;
    }
    
    // Render properties
    filteredProperties.forEach(property => {
        const propertyCard = createPropertyCard(property);
        container.appendChild(propertyCard);
    });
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
                    <span><i class="fas fa-bed mr-1"></i>${property.bedrooms}</span>
                    <span><i class="fas fa-bath mr-1"></i>${property.bathrooms}</span>
                    <span><i class="fas fa-ruler-combined mr-1"></i>${property.size}m²</span>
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
            <button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors view-details-btn" data-property-id="${property.id}">
                Ver Detalles
            </button>
        </div>
    `;
    
    // Add event listener to the button
    const viewDetailsBtn = card.querySelector('.view-details-btn');
    if (viewDetailsBtn) {
        viewDetailsBtn.addEventListener('click', function(e) {
            console.log('Button clicked for property:', property);
            e.stopPropagation();
            showPropertyModal(property);
        });
    } else {
        console.error('View details button not found in card');
    }
    
    return card;
}

// Show property modal
function showPropertyModal(property) {
    console.log('showPropertyModal called with:', property);
    console.log('Property data:', JSON.stringify(property, null, 2));
    
    const modal = document.getElementById('property-modal');
    if (!modal) {
        console.error('Property modal not found');
        return;
    }
    
    try {
        // Update modal content
        updatePropertyModal(property);
        
        // Show modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Setup scroll listener
        setupModalScrollListener();
        
        console.log('Modal opened successfully');
    } catch (error) {
        console.error('Error opening modal:', error);
    }
}

// Update property modal content
function updatePropertyModal(property) {
    console.log('Updating modal content for property:', property);
    
    // Simple update for basic modal
    const updateElement = (id, value) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        } else {
            console.warn(`Element with id '${id}' not found`);
        }
    };
    
    // Format price with secondary currency
    const currencySymbol = property.currency === 'USD' ? '$' : 'RD$';
    let priceDisplay = `${currencySymbol}${property.price ? property.price.toLocaleString() : '0'}`;
    
    // Add secondary currency
    if (property.currency === 'USD' && property.price) {
        const dopPrice = Math.round(property.price * 58.5);
        priceDisplay += ` (RD$${dopPrice.toLocaleString()})`;
    } else if (property.currency === 'DOP' && property.price) {
        const usdPrice = Math.round(property.price / 58.5);
        priceDisplay += ` ($${usdPrice.toLocaleString()} USD)`;
    }
    
    // Update modal elements
    updateElement('modal-title', property.title || 'Propiedad');
    updateElement('modal-location', property.location || 'Ubicación no especificada');
    updateElement('modal-price', priceDisplay);
    updateElement('modal-bedrooms', property.bedrooms || 0);
    updateElement('modal-bathrooms', property.bathrooms || 0);
    updateElement('modal-size', property.size || property.area || 0);
    updateElement('modal-description', property.description || 'Descripción no disponible');
    
    // Update property images
    updatePropertyImages(property);
    
    // Update agent information
    updateAgentInfo(property);
}

// Update property images in modal
function updatePropertyImages(property) {
    console.log('Updating property images for:', property);
    console.log('Property mainImage:', property.mainImage);
    console.log('Property images:', property.images);
    
    const mainImageContainer = document.getElementById('main-image-container');
    const additionalImagesContainer = document.getElementById('additional-images-container');
    
    if (!mainImageContainer || !additionalImagesContainer) {
        console.warn('Image containers not found');
        return;
    }
    
    // Clear previous images
    additionalImagesContainer.innerHTML = '';
    
    // Try to get main image from different possible sources
    let mainImage = property.mainImage || property.image || null;
    
    // Show main image
    if (mainImage && mainImage.trim() !== '') {
        console.log('Showing main image:', mainImage);
        mainImageContainer.innerHTML = `<img src="${mainImage}" alt="${property.title}" style="width: 100%; height: 100%; object-fit: cover; cursor: pointer;" onclick="showImageFullscreen('${mainImage}')">`;
    } else {
        console.log('No main image found, showing placeholder');
        mainImageContainer.innerHTML = '<i class="fas fa-image text-gray-400 text-4xl" id="main-image-placeholder"></i>';
    }
    
    // Show additional images
    let additionalImages = property.images || [];
    
    // If no additional images array, try to create one from other image fields
    if (!additionalImages || additionalImages.length === 0) {
        // Try to get images from other possible fields
        if (property.propertyImages && Array.isArray(property.propertyImages)) {
            additionalImages = property.propertyImages;
        }
    }
    
    console.log('Additional images to show:', additionalImages);
    
    if (additionalImages && additionalImages.length > 0) {
        additionalImages.forEach((image, index) => {
            if (image && image.trim() !== '') {
                const thumbnail = document.createElement('div');
                thumbnail.style.cssText = 'width: 60px; height: 60px; border-radius: 8px; overflow: hidden; cursor: pointer; border: 2px solid #e5e7eb;';
                thumbnail.innerHTML = `<img src="${image}" alt="Imagen ${index + 1}" style="width: 100%; height: 100%; object-fit: cover;" onclick="showImageFullscreen('${image}')">`;
                additionalImagesContainer.appendChild(thumbnail);
            }
        });
    }
}

// Show image in fullscreen
function showImageFullscreen(imageSrc) {
    // Create fullscreen overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); z-index: 10000; display: flex; align-items: center; justify-content: center; cursor: pointer;';
    
    // Create image element
    const img = document.createElement('img');
    img.src = imageSrc;
    img.style.cssText = 'max-width: 90%; max-height: 90%; object-fit: contain; border-radius: 8px;';
    
    // Add close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.style.cssText = 'position: absolute; top: 20px; right: 30px; background: rgba(255,255,255,0.2); color: white; border: none; border-radius: 50%; width: 40px; height: 40px; font-size: 24px; cursor: pointer;';
    
    // Add elements to overlay
    overlay.appendChild(img);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);
    
    // Close on click
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay || e.target === closeBtn) {
            document.body.removeChild(overlay);
        }
    });
    
    // Close on escape key
    const handleEscape = function(e) {
        if (e.key === 'Escape') {
            document.body.removeChild(overlay);
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

// Close property modal
function closePropertyModal() {
    const modal = document.getElementById('property-modal');
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
        
        // Hide scroll to top button
        if (scrollToTopBtn) {
            scrollToTopBtn.style.display = 'none';
        }
        
        console.log('Modal closed');
    }
}

// Add event listeners for modal
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('property-modal');
    const closeBtn = document.getElementById('close-modal');
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closePropertyModal();
        }
    });
    
    // Close modal when clicking overlay
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closePropertyModal();
            }
        });
    }
    
    // Close modal when clicking close button
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            closePropertyModal();
        });
    }
});

// Show visit request modal
function showVisitRequestModal() {
    // Close property modal
    closePropertyModal();
    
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
    
    applyFilters();
}

// Perform search
function performSearch() {
    applyFilters();
    
    // Update URL with filters
    updateUrlWithFilters();
}

// Update URL with filters
function updateUrlWithFilters() {
    const url = new URL(window.location);
    url.search = '';
    
    const keyword = document.getElementById('keyword').value;
    const location = document.getElementById('location').value;
    const propertyType = document.getElementById('propertyType').value;
    const minPrice = document.getElementById('min-price').value;
    const maxPrice = document.getElementById('max-price').value;
    const bedrooms = getSelectedBedrooms();
    const bathrooms = getSelectedBathrooms();
    const features = getSelectedFeatures();
    
    if (keyword) url.searchParams.set('keyword', keyword);
    if (location) url.searchParams.set('location', location);
    if (propertyType) url.searchParams.set('propertyType', propertyType);
    if (minPrice) url.searchParams.set('minPrice', minPrice);
    if (maxPrice) url.searchParams.set('maxPrice', maxPrice);
    if (bedrooms !== 'any') url.searchParams.set('bedrooms', bedrooms);
    if (bathrooms !== 'any') url.searchParams.set('bathrooms', bathrooms);
    if (features.length > 0) url.searchParams.set('features', features.join(','));
    
    window.history.pushState({}, '', url);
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

// Utility functions
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 fade-in';
    successDiv.textContent = message;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}

function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 fade-in';
    errorDiv.textContent = message;
    
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 3000);
}

// Update agent information in modal
function updateAgentInfo(property) {
    console.log('updateAgentInfo called with property:', property);
    
    // Simple update function
    const updateElement = (id, value) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
            console.log(`Updated ${id} with:`, value);
        } else {
            console.warn(`Element with id '${id}' not found`);
        }
    };
    
    // Get agent data from localStorage
    const users = JSON.parse(localStorage.getItem('inmobiliariaUsers') || '[]');
    console.log('All users in localStorage:', users);
    console.log('Looking for agent with id:', property.agent_id);
    
    const agent = users.find(user => user.id === property.agent_id);
    console.log('Found agent:', agent);
    
    if (agent) {
        console.log('Agent phone:', agent.phone);
        console.log('Agent email:', agent.email);
        
        updateElement('modal-agent-name', agent.fullname || agent.username || 'Agente');
        updateElement('modal-agent-role', getRoleDisplayName(agent.role));
        
        // Update agent photo
        updateAgentPhoto(agent);
        
        // Show phone number if available, otherwise show WhatsApp option
        if (agent.phone && agent.phone.trim() !== '') {
            updateElement('modal-agent-phone', agent.phone);
        } else {
            updateElement('modal-agent-phone', 'Contactar por WhatsApp');
        }
        
        // Show email if available, otherwise show default
        if (agent.email && agent.email.trim() !== '') {
            updateElement('modal-agent-email', agent.email);
        } else {
            updateElement('modal-agent-email', 'info@inmobiliariamerctel.com');
        }
    } else {
        console.log('No agent found, using fallback values');
        // Fallback to property data or default values
        updateElement('modal-agent-name', property.agent_name || 'Agente Inmobiliario');
        updateElement('modal-agent-role', 'Agente Inmobiliario');
        updateElement('modal-agent-phone', 'Contactar por WhatsApp');
        updateElement('modal-agent-email', 'info@inmobiliariamerctel.com');
        
        // Set default photo
        updateAgentPhoto(null);
    }
}

// Update agent photo
function updateAgentPhoto(agent) {
    const photoElement = document.getElementById('modal-agent-photo');
    if (!photoElement) return;
    
    if (agent && agent.photo) {
        // Show agent's photo
        photoElement.innerHTML = `<img src="${agent.photo}" alt="${agent.fullname || agent.username}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
    } else {
        // Show default icon
        photoElement.innerHTML = '<i class="fas fa-user"></i>';
    }
}

// Get role display name
function getRoleDisplayName(role) {
    const roleNames = {
        'admin': 'Administrador',
        'supervisor': 'Supervisor',
        'manager': 'Gerente',
        'agent': 'Agente Inmobiliario'
    };
    return roleNames[role] || 'Agente Inmobiliario';
}

// Handle sort
function handleSort() {
    const sortSelect = document.getElementById('sort-select');
    if (!sortSelect) return;
    
    const sortValue = sortSelect.value;
    
    switch (sortValue) {
        case 'price-asc':
            filteredProperties.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProperties.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filteredProperties.sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date));
            break;
        case 'oldest':
            filteredProperties.sort((a, b) => new Date(a.createdAt || a.date) - new Date(b.createdAt || b.date));
            break;
    }
    
    currentPage = 1;
    renderProperties();
}

// Get current property data from modal
function getCurrentPropertyData() {
    // Try to get property data from the modal elements
    const title = document.getElementById('modal-title')?.textContent;
    const location = document.getElementById('modal-location')?.textContent;
    const price = document.getElementById('modal-price')?.textContent;
    
    if (title && title !== 'Título de la Propiedad') {
        // Find the property in localStorage
        const allProperties = JSON.parse(localStorage.getItem('inmobiliariaProperties') || '[]');
        const property = allProperties.find(p => p.title === title);
        return property;
    }
    
    return null;
}

// Contact functions
function contactWhatsApp() {
    const propertyTitle = document.getElementById('modal-title')?.textContent;
    const propertyLocation = document.getElementById('modal-location')?.textContent;
    const propertyPrice = document.getElementById('modal-price')?.textContent;
    
    // Get the current property data to find the agent's real phone
    const currentProperty = getCurrentPropertyData();
    let phoneNumber = null;
    
    if (currentProperty) {
        // Get agent data from localStorage
        const users = JSON.parse(localStorage.getItem('inmobiliariaUsers') || '[]');
        const agent = users.find(user => user.id === currentProperty.agent_id);
        
        if (agent && agent.phone) {
            phoneNumber = agent.phone;
        }
    }
    
    // Create a detailed message
    const message = `🏠 *Consulta sobre Propiedad*

Hola, me interesa la siguiente propiedad:

📋 *Detalles:*
• Propiedad: ${propertyTitle}
• Ubicación: ${propertyLocation}
• Precio: ${propertyPrice}

¿Podrías darme más información sobre esta propiedad?

Gracias! 😊`;
    
    if (phoneNumber) {
        // Use the agent's real phone number
        const cleanPhone = phoneNumber.replace(/\D/g, '');
        const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    } else {
        // Default WhatsApp number for the company
        const whatsappUrl = `https://wa.me/18091234567?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    }
}

function contactEmail() {
    const propertyTitle = document.getElementById('modal-title')?.textContent;
    const propertyLocation = document.getElementById('modal-location')?.textContent;
    const propertyPrice = document.getElementById('modal-price')?.textContent;
    
    // Get the current property data to find the agent's real email
    const currentProperty = getCurrentPropertyData();
    let emailAddress = null;
    
    if (currentProperty) {
        // Get agent data from localStorage
        const users = JSON.parse(localStorage.getItem('inmobiliariaUsers') || '[]');
        const agent = users.find(user => user.id === currentProperty.agent_id);
        
        if (agent && agent.email) {
            emailAddress = agent.email;
        }
    }
    
    const subject = `🏠 Consulta sobre: ${propertyTitle}`;
    const body = `Estimado/a Agente,

Me interesa conocer más detalles sobre la siguiente propiedad:

📋 Detalles de la Propiedad:
• Propiedad: ${propertyTitle}
• Ubicación: ${propertyLocation}
• Precio: ${propertyPrice}

¿Podrías proporcionarme más información sobre:
- Disponibilidad
- Características adicionales
- Posibilidad de visita
- Condiciones de pago

Quedo atento a su respuesta.

Saludos cordiales.`;
    
    if (emailAddress) {
        // Use the agent's real email
        const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(mailtoUrl);
    } else {
        // Default email for the company
        const mailtoUrl = `mailto:info@inmobiliariamerctel.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(mailtoUrl);
    }
}

// Debug function to check properties
function debugProperties() {
    console.log('=== DEBUG PROPERTIES ===');
    
    // Load properties from localStorage
    const savedProperties = localStorage.getItem('inmobiliariaProperties');
    let allProperties = savedProperties ? JSON.parse(savedProperties) : [];
    
    console.log('Total properties found:', allProperties.length);
    
    allProperties.forEach((property, index) => {
        console.log(`\n--- Property ${index + 1} ---`);
        console.log('Title:', property.title);
        console.log('Main Image:', property.mainImage);
        console.log('Image:', property.image);
        console.log('Images array:', property.images);
        console.log('Property Images:', property.propertyImages);
        console.log('Agent ID:', property.agent_id);
        console.log('Full property data:', property);
    });
    
    // Show alert with summary
    const summary = allProperties.map((p, i) => 
        `${i + 1}. ${p.title}\n   MainImage: ${p.mainImage || 'NO'}\n   Images: ${p.images ? p.images.length : 0}\n   Agent ID: ${p.agent_id || 'NO'}`
    ).join('\n\n');
    
    alert(`Propiedades encontradas: ${allProperties.length}\n\n${summary}`);
}

// Debug function to check agent data
function debugAgent() {
    console.log('=== DEBUG AGENT ===');
    
    // Get current property from modal title
    const modalTitle = document.getElementById('modal-title')?.textContent;
    console.log('Current property title:', modalTitle);
    
    // Load properties and find current one
    const savedProperties = localStorage.getItem('inmobiliariaProperties');
    let allProperties = savedProperties ? JSON.parse(savedProperties) : [];
    
    const currentProperty = allProperties.find(p => p.title === modalTitle);
    console.log('Current property:', currentProperty);
    
    if (currentProperty) {
        console.log('Property agent_id:', currentProperty.agent_id);
        
        // Load users
        const users = JSON.parse(localStorage.getItem('inmobiliariaUsers') || '[]');
        console.log('All users:', users);
        
        const agent = users.find(user => user.id === currentProperty.agent_id);
        console.log('Found agent:', agent);
        
        if (agent) {
            console.log('Agent details:');
            console.log('- ID:', agent.id);
            console.log('- Username:', agent.username);
            console.log('- Fullname:', agent.fullname);
            console.log('- Email:', agent.email);
            console.log('- Phone:', agent.phone);
            console.log('- Role:', agent.role);
            
            alert(`Agente encontrado:\n\nNombre: ${agent.fullname || agent.username}\nEmail: ${agent.email || 'NO'}\nTeléfono: ${agent.phone || 'NO'}\nRol: ${agent.role}`);
        } else {
            alert(`No se encontró agente con ID: ${currentProperty.agent_id}\n\nUsuarios disponibles:\n${users.map(u => `- ${u.username} (ID: ${u.id})`).join('\n')}`);
        }
    } else {
        alert('No se pudo encontrar la propiedad actual');
    }
}

// Function to create a test agent with phone number
function createTestAgent() {
    console.log('Creating test agent...');
    
    // Load existing users
    const users = JSON.parse(localStorage.getItem('inmobiliariaUsers') || '[]');
    
    // Create test agent
    const testAgent = {
        id: Date.now(),
        username: 'testagent',
        password: 'test123',
        fullname: 'Agente de Prueba',
        email: 'test@inmobiliaria.com',
        role: 'agent',
        phone: '809-123-4567',
        created_at: new Date().toISOString()
    };
    
    // Add to users array
    users.push(testAgent);
    
    // Save to localStorage
    localStorage.setItem('inmobiliariaUsers', JSON.stringify(users));
    
    console.log('Test agent created:', testAgent);
    alert(`Agente de prueba creado:\n\nNombre: ${testAgent.fullname}\nTeléfono: ${testAgent.phone}\nID: ${testAgent.id}\n\nAhora crea una propiedad con este agente para probar.`);
    
    return testAgent;
}

// Scroll to top function
function scrollToTop() {
    const modal = document.getElementById('property-modal');
    if (modal) {
        const modalContent = modal.querySelector('div');
        if (modalContent) {
            modalContent.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }
}

// Setup scroll event listener for modal
function setupModalScrollListener() {
    const modal = document.getElementById('property-modal');
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    
    if (modal && scrollToTopBtn) {
        const modalContent = modal.querySelector('div');
        
        if (modalContent) {
            modalContent.addEventListener('scroll', function() {
                // Show scroll to top button when scrolled down
                if (modalContent.scrollTop > 100) {
                    scrollToTopBtn.style.display = 'block';
                } else {
                    scrollToTopBtn.style.display = 'none';
                }
            });
        }
    }
}

// Make functions globally available
window.showPropertyModal = showPropertyModal;
window.closePropertyModal = closePropertyModal;
window.contactWhatsApp = contactWhatsApp;
window.contactEmail = contactEmail;
window.showImageFullscreen = showImageFullscreen;
window.debugProperties = debugProperties;
window.debugAgent = debugAgent;
window.createTestAgent = createTestAgent;
window.scrollToTop = scrollToTop;

// Export functions for use in other modules
window.PropertiesPage = {
    showPropertyModal,
    showSuccessMessage,
    showError,
    handleSort
};

