// Car Data
const cars = [
    {
        id: 1,
        brand: 'Toyota',
        model: 'Camry',
        year: 2023,
        price: 28500,
        mileage: 15000,
        transmission: 'Automática',
        fuelType: 'Gasolina',
        image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=500&h=300&fit=crop',
        description: 'Toyota Camry 2023 en excelente estado. Único dueño, mantenimiento al día en agencia oficial.',
        features: ['Control Crucero', 'Cámara Trasera', 'Bluetooth', 'A/C', 'Asientos de Cuero']
    },
    {
        id: 2,
        brand: 'Honda',
        model: 'Civic',
        year: 2022,
        price: 24900,
        mileage: 22000,
        transmission: 'Manual',
        fuelType: 'Gasolina',
        image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=500&h=300&fit=crop',
        description: 'Honda Civic deportivo, perfectamente mantenido. Ideal para quien busca rendimiento y confiabilidad.',
        features: ['Sunroof', 'Sistema de Audio Premium', 'Apple CarPlay', 'Sensor de Estacionamiento']
    },
    {
        id: 3,
        brand: 'Ford',
        model: 'F-150',
        year: 2023,
        price: 42000,
        mileage: 8500,
        transmission: 'Automática',
        fuelType: 'Gasolina',
        image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&h=300&fit=crop',
        description: 'Pickup Ford F-150 XLT, capacidad de carga superior. Perfecta para trabajo y aventura.',
        features: ['4x4', 'Caja de Carga', 'Pantalla Touch', 'Control de Tracción', 'Asientos Calefaccionados']
    },
    {
        id: 4,
        brand: 'Chevrolet',
        model: 'Malibu',
        year: 2021,
        price: 21500,
        mileage: 35000,
        transmission: 'Automática',
        fuelType: 'Gasolina',
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&h=300&fit=crop',
        description: 'Chevrolet Malibu elegante y espacioso. Perfecto para familias, consumo eficiente.',
        features: ['Sistema OnStar', 'Wi-Fi Integrado', 'Cámara 360°', 'Sensores de Punto Ciego']
    },
    {
        id: 5,
        brand: 'Nissan',
        model: 'Altima',
        year: 2022,
        price: 26300,
        mileage: 18000,
        transmission: 'Automática',
        fuelType: 'Híbrido',
        image: 'https://images.unsplash.com/photo-1600705722520-64e28d8fba0d?w=500&h=300&fit=crop',
        description: 'Nissan Altima híbrido, excelente economía de combustible. Tecnología ProPILOT Assist.',
        features: ['ProPILOT', 'Frenos Automáticos', 'Asistencia de Carril', 'Sistema Híbrido']
    },
    {
        id: 6,
        brand: 'Mazda',
        model: 'CX-5',
        year: 2023,
        price: 32800,
        mileage: 12000,
        transmission: 'Automática',
        fuelType: 'Gasolina',
        image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=500&h=300&fit=crop',
        description: 'Mazda CX-5 SUV premium con diseño elegante. Tracción total, ideal para cualquier terreno.',
        features: ['AWD', 'Sistema Bose', 'Head-Up Display', 'Navegación GPS', 'Asientos Ventilados']
    },
    {
        id: 7,
        brand: 'Toyota',
        model: 'RAV4',
        year: 2022,
        price: 29900,
        mileage: 20000,
        transmission: 'Automática',
        fuelType: 'Híbrido',
        image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=500&h=300&fit=crop',
        description: 'Toyota RAV4 híbrida, perfecta combinación de eficiencia y espacio. Versión Adventure.',
        features: ['Modo ECO', 'Techo Panorámico', 'Sistema de Seguridad TSS', 'Carga USB múltiple']
    },
    {
        id: 8,
        brand: 'Honda',
        model: 'CR-V',
        year: 2023,
        price: 33500,
        mileage: 9000,
        transmission: 'Automática',
        fuelType: 'Gasolina',
        image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=500&h=300&fit=crop',
        description: 'Honda CR-V 2023 como nueva. Espaciosa, confiable y con todas las características de seguridad.',
        features: ['Honda Sensing', 'Control de Voz', 'Wireless CarPlay', 'Apertura Manos Libres']
    },
    {
        id: 9,
        brand: 'Ford',
        model: 'Mustang',
        year: 2021,
        price: 38900,
        mileage: 16000,
        transmission: 'Manual',
        fuelType: 'Gasolina',
        image: 'https://images.unsplash.com/photo-1584345604476-8ec5f5d0b6ec?w=500&h=300&fit=crop',
        description: 'Ford Mustang GT deportivo icónico. Motor V8, experiencia de conducción inigualable.',
        features: ['Motor V8', 'Modo Track', 'Escape Deportivo', 'Asientos Recaro', 'Pantalla Digital']
    },
    {
        id: 10,
        brand: 'Chevrolet',
        model: 'Equinox',
        year: 2022,
        price: 27400,
        mileage: 24000,
        transmission: 'Automática',
        fuelType: 'Gasolina',
        image: 'https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?w=500&h=300&fit=crop',
        description: 'Chevrolet Equinox SUV compacta ideal para ciudad. Tecnología moderna y gran espacio interior.',
        features: ['Teen Driver', 'MyLink', 'Carga Inalámbrica', 'Alerta de Tráfico Cruzado']
    },
    {
        id: 11,
        brand: 'Nissan',
        model: 'Sentra',
        year: 2023,
        price: 22800,
        mileage: 11000,
        transmission: 'Automática',
        fuelType: 'Gasolina',
        image: 'https://images.unsplash.com/photo-1617531653520-bd466ad8c326?w=500&h=300&fit=crop',
        description: 'Nissan Sentra sedán económico pero elegante. Excelente para uso diario en ciudad.',
        features: ['Android Auto', 'Alerta de Colisión', 'Monitor de Punto Ciego', 'USB-C']
    },
    {
        id: 12,
        brand: 'Mazda',
        model: 'Mazda3',
        year: 2022,
        price: 25600,
        mileage: 19000,
        transmission: 'Automática',
        fuelType: 'Gasolina',
        image: 'https://images.unsplash.com/photo-1612825173281-9a193378527e?w=500&h=300&fit=crop',
        description: 'Mazda3 con diseño deportivo premium. Manejo ágil y acabados de lujo a precio accesible.',
        features: ['Sistema i-ACTIVSENSE', 'Mazda Connect', 'Leatherette', 'Control Adaptativo']
    }
];

// Global variables
let filteredCars = [...cars];

// DOM Elements
const carGrid = document.getElementById('carGrid');
const searchInput = document.getElementById('searchInput');
const brandFilter = document.getElementById('brandFilter');
const priceFilter = document.getElementById('priceFilter');
const yearFilter = document.getElementById('yearFilter');
const clearFiltersBtn = document.getElementById('clearFilters');
const noResults = document.getElementById('noResults');
const modal = document.getElementById('carModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const contactForm = document.getElementById('contactForm');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    displayCars(cars);
    setupEventListeners();
});

// Display Cars
function displayCars(carsToDisplay) {
    carGrid.innerHTML = '';
    
    if (carsToDisplay.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    carsToDisplay.forEach(car => {
        const carCard = createCarCard(car);
        carGrid.appendChild(carCard);
    });
}

// Create Car Card
function createCarCard(car) {
    const card = document.createElement('div');
    card.className = 'car-card';
    card.onclick = () => openCarModal(car);
    
    card.innerHTML = `
        <img src="${car.image}" alt="${car.brand} ${car.model}" class="car-image">
        <div class="car-details">
            <h3 class="car-title">${car.year} ${car.brand} ${car.model}</h3>
            <p class="car-price">$${car.price.toLocaleString()}</p>
            <div class="car-specs">
                <span class="spec-item">
                    <i class="fas fa-calendar"></i>
                    ${car.year}
                </span>
                <span class="spec-item">
                    <i class="fas fa-tachometer-alt"></i>
                    ${car.mileage.toLocaleString()} km
                </span>
                <span class="spec-item">
                    <i class="fas fa-cog"></i>
                    ${car.transmission}
                </span>
                <span class="spec-item">
                    <i class="fas fa-gas-pump"></i>
                    ${car.fuelType}
                </span>
            </div>
            <p class="car-description">${car.description.substring(0, 100)}...</p>
            <div class="car-features">
                ${car.features.slice(0, 3).map(feature => 
                    `<span class="feature-badge">${feature}</span>`
                ).join('')}
            </div>
            <button class="view-details-btn">Ver Detalles</button>
        </div>
    `;
    
    return card;
}

// Open Car Modal
function openCarModal(car) {
    modalBody.innerHTML = `
        <img src="${car.image}" alt="${car.brand} ${car.model}" class="modal-car-image">
        <h2 class="modal-car-title">${car.year} ${car.brand} ${car.model}</h2>
        <p class="modal-car-price">$${car.price.toLocaleString()}</p>
        
        <h3 style="margin-bottom: 1rem; color: var(--secondary-color);">Especificaciones</h3>
        <div class="modal-specs">
            <div class="modal-spec-item">
                <i class="fas fa-calendar"></i>
                <div>
                    <strong>Año:</strong> ${car.year}
                </div>
            </div>
            <div class="modal-spec-item">
                <i class="fas fa-tachometer-alt"></i>
                <div>
                    <strong>Kilometraje:</strong> ${car.mileage.toLocaleString()} km
                </div>
            </div>
            <div class="modal-spec-item">
                <i class="fas fa-cog"></i>
                <div>
                    <strong>Transmisión:</strong> ${car.transmission}
                </div>
            </div>
            <div class="modal-spec-item">
                <i class="fas fa-gas-pump"></i>
                <div>
                    <strong>Combustible:</strong> ${car.fuelType}
                </div>
            </div>
        </div>
        
        <h3 style="margin-bottom: 1rem; color: var(--secondary-color);">Descripción</h3>
        <p class="modal-car-description">${car.description}</p>
        
        <h3 style="margin-bottom: 1rem; color: var(--secondary-color);">Características</h3>
        <div class="modal-features">
            ${car.features.map(feature => 
                `<div class="modal-feature">
                    <i class="fas fa-check-circle"></i>
                    <span>${feature}</span>
                </div>`
            ).join('')}
        </div>
        
        <button class="contact-dealer-btn" onclick="contactDealer('${car.brand} ${car.model}')">
            <i class="fas fa-phone"></i> Contactar Vendedor
        </button>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeCarModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Contact Dealer
function contactDealer(carName) {
    closeCarModal();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('message').value = `Hola, estoy interesado en el ${carName}. ¿Podrían darme más información?`;
}

// Filter Cars
function filterCars() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedBrand = brandFilter.value;
    const selectedPrice = priceFilter.value;
    const selectedYear = yearFilter.value;
    
    filteredCars = cars.filter(car => {
        // Search filter
        const matchesSearch = searchTerm === '' || 
            car.brand.toLowerCase().includes(searchTerm) ||
            car.model.toLowerCase().includes(searchTerm);
        
        // Brand filter
        const matchesBrand = selectedBrand === '' || car.brand === selectedBrand;
        
        // Price filter
        let matchesPrice = true;
        if (selectedPrice !== '') {
            const [min, max] = selectedPrice.split('-').map(Number);
            matchesPrice = car.price >= min && car.price <= max;
        }
        
        // Year filter
        let matchesYear = true;
        if (selectedYear !== '') {
            if (selectedYear === '2019') {
                matchesYear = car.year <= 2019;
            } else {
                matchesYear = car.year === parseInt(selectedYear);
            }
        }
        
        return matchesSearch && matchesBrand && matchesPrice && matchesYear;
    });
    
    displayCars(filteredCars);
}

// Clear Filters
function clearFilters() {
    searchInput.value = '';
    brandFilter.value = '';
    priceFilter.value = '';
    yearFilter.value = '';
    filteredCars = [...cars];
    displayCars(cars);
}

// Setup Event Listeners
function setupEventListeners() {
    // Search and filters
    searchInput.addEventListener('input', filterCars);
    brandFilter.addEventListener('change', filterCars);
    priceFilter.addEventListener('change', filterCars);
    yearFilter.addEventListener('change', filterCars);
    clearFiltersBtn.addEventListener('click', clearFilters);
    
    // Modal
    closeModal.addEventListener('click', closeCarModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeCarModal();
        }
    });
    
    // Hamburger menu
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // Contact form
    contactForm.addEventListener('submit', handleContactForm);
    
    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });
}

// Handle Contact Form
function handleContactForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // In a real application, you would send this data to a server
    console.log('Form submitted:', { name, email, phone, message });
    
    // Show success message
    alert(`¡Gracias ${name}! Tu mensaje ha sido enviado. Nos pondremos en contacto contigo pronto.`);
    
    // Reset form
    contactForm.reset();
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeCarModal();
    }
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe all car cards
setTimeout(() => {
    document.querySelectorAll('.car-card').forEach(card => {
        observer.observe(card);
    });
}, 100);

// Lazy loading for images
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// Export functions for global use
window.contactDealer = contactDealer;
