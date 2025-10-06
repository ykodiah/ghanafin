// Global variables
let currentSection = 'dashboard';
let shipments = [];
let drivers = [];
let vehicles = [];

// Sample data
const sampleShipments = [
    {
        id: 'SH-001',
        origin: 'New York, NY',
        destination: 'Los Angeles, CA',
        driver: 'John Smith',
        vehicle: 'Ford F-150',
        status: 'In Transit',
        created: '2024-01-15',
        weight: 1500,
        priority: 'High'
    },
    {
        id: 'SH-002',
        origin: 'Chicago, IL',
        destination: 'Miami, FL',
        driver: 'Sarah Johnson',
        vehicle: 'Chevrolet Silverado',
        status: 'Delivered',
        created: '2024-01-14',
        weight: 2200,
        priority: 'Medium'
    },
    {
        id: 'SH-003',
        origin: 'Seattle, WA',
        destination: 'Denver, CO',
        driver: 'John Smith',
        vehicle: 'Ford F-150',
        status: 'Pending',
        created: '2024-01-16',
        weight: 1800,
        priority: 'Low'
    }
];

const sampleDrivers = [
    {
        id: 1,
        name: 'John Smith',
        license: 'CDL-12345',
        phone: '(555) 123-4567',
        status: 'Available',
        avatar: 'https://via.placeholder.com/80'
    },
    {
        id: 2,
        name: 'Sarah Johnson',
        license: 'CDL-67890',
        phone: '(555) 987-6543',
        status: 'On Route',
        avatar: 'https://via.placeholder.com/80'
    }
];

const sampleVehicles = [
    {
        id: 1,
        make: 'Ford',
        model: 'F-150',
        license: 'ABC-123',
        capacity: '2,500 lbs',
        status: 'Available'
    },
    {
        id: 2,
        make: 'Chevrolet',
        model: 'Silverado',
        license: 'XYZ-789',
        capacity: '3,000 lbs',
        status: 'In Use'
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadSampleData();
    setupEventListeners();
});

function initializeApp() {
    // Set initial state
    shipments = [...sampleShipments];
    drivers = [...sampleDrivers];
    vehicles = [...sampleVehicles];
    
    // Load initial data
    loadShipmentsTable();
    updateDashboardStats();
}

function loadSampleData() {
    // This function can be used to load data from an API
    console.log('Loading sample data...');
}

function setupEventListeners() {
    // Navigation menu
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            showSection(section);
        });
    });

    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    searchInput.addEventListener('input', function() {
        performSearch(this.value);
    });

    // Modal close on outside click
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
}

// Navigation functions
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Remove active class from nav items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });

    // Show selected section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // Update active nav item
    const activeNavItem = document.querySelector(`[data-section="${sectionName}"]`);
    if (activeNavItem) {
        activeNavItem.classList.add('active');
    }

    // Update page title
    updatePageTitle(sectionName);

    // Load section-specific data
    loadSectionData(sectionName);

    currentSection = sectionName;
}

function updatePageTitle(sectionName) {
    const titles = {
        dashboard: 'Dashboard',
        shipments: 'Shipment Management',
        drivers: 'Driver Management',
        vehicles: 'Vehicle Management',
        routes: 'Route Management',
        tracking: 'Real-time Tracking',
        reports: 'Reports & Analytics'
    };

    const subtitles = {
        dashboard: 'Overview of your logistics operations',
        shipments: 'Manage and track all shipments',
        drivers: 'Manage driver information and assignments',
        vehicles: 'Manage fleet vehicles and maintenance',
        routes: 'Plan and optimize delivery routes',
        tracking: 'Track shipments in real-time',
        reports: 'View analytics and generate reports'
    };

    document.getElementById('page-title').textContent = titles[sectionName] || 'Dashboard';
    document.getElementById('page-subtitle').textContent = subtitles[sectionName] || 'Overview of your logistics operations';
}

function loadSectionData(sectionName) {
    switch(sectionName) {
        case 'shipments':
            loadShipmentsTable();
            break;
        case 'drivers':
            loadDriversGrid();
            break;
        case 'vehicles':
            loadVehiclesGrid();
            break;
        case 'routes':
            loadRoutesData();
            break;
        case 'tracking':
            loadTrackingData();
            break;
        case 'reports':
            loadReportsData();
            break;
    }
}

// Dashboard functions
function updateDashboardStats() {
    // Update stats based on current data
    const totalShipments = shipments.length;
    const activeVehicles = vehicles.filter(v => v.status === 'Available').length;
    const onTimeDeliveries = shipments.filter(s => s.status === 'Delivered').length;
    const revenue = shipments.length * 75; // Sample calculation

    // Update stat cards (these would be updated with real data)
    console.log('Dashboard stats updated');
}

// Shipment management functions
function loadShipmentsTable() {
    const tbody = document.getElementById('shipments-table-body');
    if (!tbody) return;

    tbody.innerHTML = '';
    
    shipments.forEach(shipment => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${shipment.id}</td>
            <td>${shipment.origin}</td>
            <td>${shipment.destination}</td>
            <td>${shipment.driver}</td>
            <td>${shipment.vehicle}</td>
            <td><span class="shipment-status ${shipment.status.toLowerCase().replace(' ', '-')}">${shipment.status}</span></td>
            <td>${shipment.created}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editShipment('${shipment.id}')">Edit</button>
                <button class="btn btn-sm btn-secondary" onclick="viewShipment('${shipment.id}')">View</button>
                <button class="btn btn-sm btn-danger" onclick="deleteShipment('${shipment.id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openShipmentModal() {
    document.getElementById('shipmentModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function saveShipment() {
    const form = document.getElementById('shipmentForm');
    const formData = new FormData(form);
    
    const newShipment = {
        id: 'SH-' + String(shipments.length + 1).padStart(3, '0'),
        origin: document.getElementById('origin').value,
        destination: document.getElementById('destination').value,
        driver: document.getElementById('driver').value,
        vehicle: document.getElementById('vehicle').value,
        status: 'Pending',
        created: new Date().toISOString().split('T')[0],
        weight: document.getElementById('weight').value,
        priority: document.getElementById('priority').value
    };

    shipments.push(newShipment);
    loadShipmentsTable();
    closeModal('shipmentModal');
    form.reset();
    
    showMessage('Shipment created successfully!', 'success');
}

function editShipment(shipmentId) {
    const shipment = shipments.find(s => s.id === shipmentId);
    if (shipment) {
        // Pre-fill form with shipment data
        document.getElementById('origin').value = shipment.origin;
        document.getElementById('destination').value = shipment.destination;
        document.getElementById('driver').value = shipment.driver;
        document.getElementById('vehicle').value = shipment.vehicle;
        document.getElementById('weight').value = shipment.weight;
        document.getElementById('priority').value = shipment.priority;
        
        openShipmentModal();
    }
}

function viewShipment(shipmentId) {
    const shipment = shipments.find(s => s.id === shipmentId);
    if (shipment) {
        alert(`Shipment Details:\nID: ${shipment.id}\nRoute: ${shipment.origin} → ${shipment.destination}\nDriver: ${shipment.driver}\nVehicle: ${shipment.vehicle}\nStatus: ${shipment.status}\nWeight: ${shipment.weight} lbs\nPriority: ${shipment.priority}`);
    }
}

function deleteShipment(shipmentId) {
    if (confirm('Are you sure you want to delete this shipment?')) {
        shipments = shipments.filter(s => s.id !== shipmentId);
        loadShipmentsTable();
        showMessage('Shipment deleted successfully!', 'success');
    }
}

// Driver management functions
function loadDriversGrid() {
    const driversGrid = document.querySelector('.drivers-grid');
    if (!driversGrid) return;

    driversGrid.innerHTML = '';
    
    drivers.forEach(driver => {
        const driverCard = document.createElement('div');
        driverCard.className = 'driver-card';
        driverCard.innerHTML = `
            <div class="driver-avatar">
                <img src="${driver.avatar}" alt="Driver">
            </div>
            <div class="driver-info">
                <h4>${driver.name}</h4>
                <p>License: ${driver.license}</p>
                <p>Phone: ${driver.phone}</p>
                <div class="driver-status ${driver.status.toLowerCase().replace(' ', '-')}">${driver.status}</div>
            </div>
            <div class="driver-actions">
                <button class="btn btn-sm btn-primary" onclick="editDriver(${driver.id})">Edit</button>
                <button class="btn btn-sm btn-secondary" onclick="viewDriver(${driver.id})">View Details</button>
            </div>
        `;
        driversGrid.appendChild(driverCard);
    });
}

function openDriverModal() {
    // Create and show driver modal
    showMessage('Driver modal would open here', 'success');
}

function editDriver(driverId) {
    const driver = drivers.find(d => d.id === driverId);
    if (driver) {
        showMessage(`Editing driver: ${driver.name}`, 'success');
    }
}

function viewDriver(driverId) {
    const driver = drivers.find(d => d.id === driverId);
    if (driver) {
        alert(`Driver Details:\nName: ${driver.name}\nLicense: ${driver.license}\nPhone: ${driver.phone}\nStatus: ${driver.status}`);
    }
}

// Vehicle management functions
function loadVehiclesGrid() {
    const vehiclesGrid = document.querySelector('.vehicles-grid');
    if (!vehiclesGrid) return;

    vehiclesGrid.innerHTML = '';
    
    vehicles.forEach(vehicle => {
        const vehicleCard = document.createElement('div');
        vehicleCard.className = 'vehicle-card';
        vehicleCard.innerHTML = `
            <div class="vehicle-image">
                <i class="fas fa-truck"></i>
            </div>
            <div class="vehicle-info">
                <h4>${vehicle.make} ${vehicle.model}</h4>
                <p>License: ${vehicle.license}</p>
                <p>Capacity: ${vehicle.capacity}</p>
                <div class="vehicle-status ${vehicle.status.toLowerCase().replace(' ', '-')}">${vehicle.status}</div>
            </div>
            <div class="vehicle-actions">
                <button class="btn btn-sm btn-primary" onclick="editVehicle(${vehicle.id})">Edit</button>
                <button class="btn btn-sm btn-secondary" onclick="maintenanceVehicle(${vehicle.id})">Maintenance</button>
            </div>
        `;
        vehiclesGrid.appendChild(vehicleCard);
    });
}

function openVehicleModal() {
    showMessage('Vehicle modal would open here', 'success');
}

function editVehicle(vehicleId) {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (vehicle) {
        showMessage(`Editing vehicle: ${vehicle.make} ${vehicle.model}`, 'success');
    }
}

function maintenanceVehicle(vehicleId) {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (vehicle) {
        showMessage(`Scheduling maintenance for: ${vehicle.make} ${vehicle.model}`, 'success');
    }
}

// Route management functions
function loadRoutesData() {
    // Load route data
    console.log('Loading routes data...');
}

function openRouteModal() {
    showMessage('Route creation modal would open here', 'success');
}

// Tracking functions
function loadTrackingData() {
    // Load tracking data
    console.log('Loading tracking data...');
}

// Reports functions
function loadReportsData() {
    // Load reports data
    console.log('Loading reports data...');
}

// Search functionality
function performSearch(query) {
    if (query.length < 2) return;
    
    const results = [];
    
    // Search shipments
    shipments.forEach(shipment => {
        if (shipment.id.toLowerCase().includes(query.toLowerCase()) ||
            shipment.origin.toLowerCase().includes(query.toLowerCase()) ||
            shipment.destination.toLowerCase().includes(query.toLowerCase()) ||
            shipment.driver.toLowerCase().includes(query.toLowerCase())) {
            results.push({ type: 'shipment', data: shipment });
        }
    });
    
    // Search drivers
    drivers.forEach(driver => {
        if (driver.name.toLowerCase().includes(query.toLowerCase()) ||
            driver.license.toLowerCase().includes(query.toLowerCase())) {
            results.push({ type: 'driver', data: driver });
        }
    });
    
    // Search vehicles
    vehicles.forEach(vehicle => {
        if (vehicle.make.toLowerCase().includes(query.toLowerCase()) ||
            vehicle.model.toLowerCase().includes(query.toLowerCase()) ||
            vehicle.license.toLowerCase().includes(query.toLowerCase())) {
            results.push({ type: 'vehicle', data: vehicle });
        }
    });
    
    console.log('Search results:', results);
    // In a real application, you would display these results in a dropdown or results panel
}

// Utility functions
function showMessage(message, type = 'success') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Insert at the top of the current section
    const currentSectionElement = document.querySelector('.content-section.active');
    if (currentSectionElement) {
        currentSectionElement.insertBefore(messageDiv, currentSectionElement.firstChild);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }
}

// Filter functions
function applyFilters() {
    const statusFilter = document.querySelector('.filter-select').value;
    const fromDate = document.querySelector('input[placeholder="From Date"]').value;
    const toDate = document.querySelector('input[placeholder="To Date"]').value;
    
    let filteredShipments = [...shipments];
    
    if (statusFilter && statusFilter !== 'All Status') {
        filteredShipments = filteredShipments.filter(s => s.status === statusFilter);
    }
    
    if (fromDate) {
        filteredShipments = filteredShipments.filter(s => s.created >= fromDate);
    }
    
    if (toDate) {
        filteredShipments = filteredShipments.filter(s => s.created <= toDate);
    }
    
    // Update table with filtered data
    updateShipmentsTable(filteredShipments);
}

function updateShipmentsTable(shipmentsToShow) {
    const tbody = document.getElementById('shipments-table-body');
    if (!tbody) return;

    tbody.innerHTML = '';
    
    shipmentsToShow.forEach(shipment => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${shipment.id}</td>
            <td>${shipment.origin}</td>
            <td>${shipment.destination}</td>
            <td>${shipment.driver}</td>
            <td>${shipment.vehicle}</td>
            <td><span class="shipment-status ${shipment.status.toLowerCase().replace(' ', '-')}">${shipment.status}</span></td>
            <td>${shipment.created}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editShipment('${shipment.id}')">Edit</button>
                <button class="btn btn-sm btn-secondary" onclick="viewShipment('${shipment.id}')">View</button>
                <button class="btn btn-sm btn-danger" onclick="deleteShipment('${shipment.id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Add event listeners for filter buttons
document.addEventListener('DOMContentLoaded', function() {
    // Apply filters button
    const applyFiltersBtn = document.querySelector('.filters .btn-secondary');
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', applyFilters);
    }
    
    // Generate report button
    const generateReportBtn = document.querySelector('.report-controls .btn-primary');
    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', function() {
            showMessage('Generating report...', 'success');
        });
    }
    
    // Export PDF button
    const exportPdfBtn = document.querySelector('.report-controls .btn-secondary');
    if (exportPdfBtn) {
        exportPdfBtn.addEventListener('click', function() {
            showMessage('Exporting PDF...', 'success');
        });
    }
    
    // Track shipment button
    const trackShipmentBtn = document.querySelector('.tracking-controls .btn-primary');
    if (trackShipmentBtn) {
        trackShipmentBtn.addEventListener('click', function() {
            const trackingInput = document.querySelector('.tracking-input');
            const shipmentId = trackingInput.value;
            if (shipmentId) {
                trackShipment(shipmentId);
            } else {
                showMessage('Please enter a shipment ID', 'error');
            }
        });
    }
});

function trackShipment(shipmentId) {
    const shipment = shipments.find(s => s.id === shipmentId);
    if (shipment) {
        showMessage(`Tracking shipment ${shipmentId}: ${shipment.origin} → ${shipment.destination}`, 'success');
        // In a real application, this would show the shipment on the map
    } else {
        showMessage(`Shipment ${shipmentId} not found`, 'error');
    }
}

// Add smooth scrolling and animations
function addAnimations() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.stat-card, .driver-card, .vehicle-card, .route-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', addAnimations);

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Ctrl + N for new shipment
    if (event.ctrlKey && event.key === 'n') {
        event.preventDefault();
        if (currentSection === 'shipments') {
            openShipmentModal();
        }
    }
    
    // Escape to close modals
    if (event.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (modal.style.display === 'block') {
                modal.style.display = 'none';
            }
        });
    }
});

// Add loading states for better UX
function showLoading(element) {
    element.classList.add('loading');
}

function hideLoading(element) {
    element.classList.remove('loading');
}

// Add confirmation dialogs for destructive actions
function confirmAction(message, callback) {
    if (confirm(message)) {
        callback();
    }
}

// Export functions for global access
window.showSection = showSection;
window.openShipmentModal = openShipmentModal;
window.closeModal = closeModal;
window.saveShipment = saveShipment;
window.editShipment = editShipment;
window.viewShipment = viewShipment;
window.deleteShipment = deleteShipment;
window.openDriverModal = openDriverModal;
window.editDriver = editDriver;
window.viewDriver = viewDriver;
window.openVehicleModal = openVehicleModal;
window.editVehicle = editVehicle;
window.maintenanceVehicle = maintenanceVehicle;
window.openRouteModal = openRouteModal;