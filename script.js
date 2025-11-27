// Sample Data
let incidents = [
    {
        id: 1,
        type: 'medical',
        location: 'library',
        description: 'Student experiencing chest pain. Medical team dispatched.',
        reporter: 'John Smith',
        status: 'active',
        timestamp: new Date(Date.now() - 30 * 60000), // 30 minutes ago
        contact: '555-0101'
    },
    {
        id: 2,
        type: 'fire',
        location: 'cafeteria',
        description: 'Smoke detected in kitchen area. Fire department notified.',
        reporter: 'Sarah Johnson',
        status: 'resolved',
        timestamp: new Date(Date.now() - 2 * 60 * 60000), // 2 hours ago
        contact: '555-0102'
    },
    {
        id: 3,
        type: 'security',
        location: 'parking',
        description: 'Suspicious activity reported. Security investigating.',
        reporter: 'Mike Davis',
        status: 'active',
        timestamp: new Date(Date.now() - 15 * 60000), // 15 minutes ago
        contact: '555-0103'
    }
];

let broadcasts = [
    {
        id: 1,
        priority: 'high',
        title: 'Campus Maintenance Alert',
        message: 'Scheduled power maintenance in Admin Building from 2 PM to 4 PM today. Please plan accordingly.',
        locations: ['admin'],
        timestamp: new Date(Date.now() - 1 * 60 * 60000), // 1 hour ago
        author: 'Admin Team'
    },
    {
        id: 2,
        priority: 'medium',
        title: 'Weather Advisory',
        message: 'Heavy rain expected this afternoon. Please use caution when walking between buildings.',
        locations: ['all'],
        timestamp: new Date(Date.now() - 3 * 60 * 60000), // 3 hours ago
        author: 'Safety Office'
    }
];

let locationAlerts = {
    library: 'safe',
    dormitory: 'safe',
    cafeteria: 'safe',
    gymnasium: 'safe',
    parking: 'warning',
    admin: 'safe'
};

const hotlines = [
    {
        id: 1,
        name: 'Emergency Services',
        number: '911',
        description: 'For life-threatening emergencies',
        hours: '24/7',
        type: 'emergency'
    },
    {
        id: 2,
        name: 'Campus Security',
        number: '(555) 123-4567',
        description: 'Campus security and safety concerns',
        hours: '24/7',
        type: 'security'
    },
    {
        id: 3,
        name: 'Medical Center',
        number: '(555) 123-4568',
        description: 'Campus medical services',
        hours: 'Mon-Fri: 8 AM - 6 PM',
        type: 'medical'
    },
    {
        id: 4,
        name: 'Crisis Hotline',
        number: '(555) 123-4569',
        description: 'Mental health and crisis support',
        hours: '24/7',
        type: 'emergency'
    },
    {
        id: 5,
        name: 'Facilities Management',
        number: '(555) 123-4570',
        description: 'Building maintenance and repairs',
        hours: 'Mon-Fri: 7 AM - 5 PM',
        type: 'other'
    },
    {
        id: 6,
        name: 'IT Support',
        number: '(555) 123-4571',
        description: 'Technical support and IT emergencies',
        hours: 'Mon-Fri: 8 AM - 8 PM',
        type: 'other'
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeIncidents();
    initializeAlerts();
    initializeBroadcasts();
    initializeHotlines();
    initializeModals();
    checkForEmergencyBanner();
});

// Navigation
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const logoLink = document.querySelector('.logo-link');

    // Handle logo click
    if (logoLink) {
        logoLink.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToSection('incidents', navItems, sections);
        });
    }

    // Handle nav item clicks
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('href').substring(1);
            navigateToSection(targetId, navItems, sections);
        });
    });
}

function navigateToSection(targetId, navItems, sections) {
    // Update active nav item
    navItems.forEach(nav => {
        nav.classList.remove('active');
        if (nav.getAttribute('href') === `#${targetId}`) {
            nav.classList.add('active');
        }
    });

    // Show target section
    sections.forEach(section => section.classList.remove('active'));
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.add('active');
        // Smooth scroll to top of section
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Incidents
function initializeIncidents() {
    renderIncidents();
    
    document.getElementById('reportIncidentBtn').addEventListener('click', () => {
        document.getElementById('incidentModal').classList.add('active');
    });

    document.getElementById('incidentFilter').addEventListener('change', filterIncidents);
    document.getElementById('incidentSearch').addEventListener('input', filterIncidents);

    document.getElementById('incidentForm').addEventListener('submit', handleIncidentSubmit);
}

function renderIncidents(filteredIncidents = null) {
    const grid = document.getElementById('incidentsGrid');
    const incidentsToRender = filteredIncidents || incidents;

    if (incidentsToRender.length === 0) {
        grid.innerHTML = '<p style="text-align: center; color: var(--text-light); grid-column: 1 / -1; padding: 3rem;">No incidents found.</p>';
        return;
    }

    grid.innerHTML = incidentsToRender.map(incident => {
        const timeAgo = getTimeAgo(incident.timestamp);
        const locationName = getLocationName(incident.location);

        return `
            <div class="incident-card ${incident.type}">
                <div class="incident-header">
                    <span class="incident-type">${incident.type}</span>
                    <span class="incident-status ${incident.status}">${incident.status}</span>
                </div>
                <h3 class="incident-title">${locationName}</h3>
                <p class="incident-description">${incident.description}</p>
                <div class="incident-meta">
                    <div class="incident-meta-item">
                        <span>📍</span>
                        <span>${locationName}</span>
                    </div>
                    <div class="incident-meta-item">
                        <span>👤</span>
                        <span>${incident.reporter}</span>
                    </div>
                    <div class="incident-meta-item">
                        <span>🕐</span>
                        <span>${timeAgo}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function filterIncidents() {
    const filter = document.getElementById('incidentFilter').value;
    const search = document.getElementById('incidentSearch').value.toLowerCase();

    let filtered = incidents;

    if (filter !== 'all') {
        filtered = filtered.filter(incident => 
            filter === 'active' ? incident.status === 'active' :
            filter === 'resolved' ? incident.status === 'resolved' :
            incident.type === filter
        );
    }

    if (search) {
        filtered = filtered.filter(incident =>
            incident.description.toLowerCase().includes(search) ||
            incident.reporter.toLowerCase().includes(search) ||
            getLocationName(incident.location).toLowerCase().includes(search)
        );
    }

    renderIncidents(filtered);
}

function handleIncidentSubmit(e) {
    e.preventDefault();

    const newIncident = {
        id: incidents.length + 1,
        type: document.getElementById('incidentType').value,
        location: document.getElementById('incidentLocation').value,
        description: document.getElementById('incidentDescription').value,
        reporter: document.getElementById('reporterName').value,
        contact: document.getElementById('reporterContact').value || 'N/A',
        status: 'active',
        timestamp: new Date()
    };

    incidents.unshift(newIncident);
    updateLocationAlert(newIncident.location, 'warning');
    renderIncidents();
    closeModal('incidentModal');
    document.getElementById('incidentForm').reset();

    // Show success message
    showNotification('Incident reported successfully!', 'success');
}

// Location Alerts
function initializeAlerts() {
    updateMapDisplay();
    renderLocationAlerts();

    // Update map areas on click
    document.querySelectorAll('.map-area').forEach(area => {
        area.addEventListener('click', () => {
            const location = area.getAttribute('data-location');
            showLocationInfo(location);
        });
    });
}

function updateMapDisplay() {
    document.querySelectorAll('.map-area').forEach(area => {
        const location = area.getAttribute('data-location');
        const status = locationAlerts[location] || 'safe';
        area.setAttribute('data-status', status);
    });
}

function renderLocationAlerts() {
    const alertsList = document.getElementById('alertsList');
    const alertLocations = Object.entries(locationAlerts).filter(([_, status]) => status !== 'safe');

    if (alertLocations.length === 0) {
        alertsList.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">All locations are safe. No active alerts.</p>';
        return;
    }

    alertsList.innerHTML = alertLocations.map(([location, status]) => {
        const locationName = getLocationName(location);
        return `
            <div class="alert-item ${status === 'danger' ? 'danger' : ''}">
                <div class="alert-header">
                    <span class="alert-location">${locationName}</span>
                    <span class="alert-time">Active Alert</span>
                </div>
                <p class="alert-message">${getAlertMessage(location, status)}</p>
            </div>
        `;
    }).join('');
}

function updateLocationAlert(location, status) {
    locationAlerts[location] = status;
    updateMapDisplay();
    renderLocationAlerts();
}

function getAlertMessage(location, status) {
    if (status === 'danger') {
        return 'Emergency situation reported. Please avoid this area and follow emergency procedures.';
    } else if (status === 'warning') {
        return 'Incident reported in this area. Please use caution when entering.';
    }
    return 'No alerts for this location.';
}

function showLocationInfo(location) {
    const status = locationAlerts[location] || 'safe';
    const locationName = getLocationName(location);
    alert(`Location: ${locationName}\nStatus: ${status.toUpperCase()}\n\n${getAlertMessage(location, status)}`);
}

// Broadcasts
function initializeBroadcasts() {
    renderBroadcasts();

    // Check if admin (for demo, always show)
    const adminBtn = document.getElementById('adminBroadcastBtn');
    if (adminBtn) {
        adminBtn.style.display = 'block';
        adminBtn.addEventListener('click', () => {
            document.getElementById('broadcastModal').classList.add('active');
        });
    }

    document.getElementById('broadcastForm').addEventListener('submit', handleBroadcastSubmit);
}

function renderBroadcasts() {
    const container = document.getElementById('broadcastsContainer');

    if (broadcasts.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 3rem;">No broadcasts available.</p>';
        return;
    }

    container.innerHTML = broadcasts.map(broadcast => {
        const timeAgo = getTimeAgo(broadcast.timestamp);
        const locations = broadcast.locations.includes('all') 
            ? ['All Locations'] 
            : broadcast.locations.map(loc => getLocationName(loc));

        return `
            <div class="broadcast-card ${broadcast.priority}">
                <div class="broadcast-header">
                    <span class="broadcast-priority ${broadcast.priority}">${broadcast.priority}</span>
                    <span style="font-size: 0.875rem; color: var(--text-light);">${timeAgo}</span>
                </div>
                <h3 class="broadcast-title">${broadcast.title}</h3>
                <p class="broadcast-message">${broadcast.message}</p>
                <div class="broadcast-meta">
                    <div class="broadcast-locations">
                        ${locations.map(loc => `<span class="location-tag">${loc}</span>`).join('')}
                    </div>
                    <span style="font-size: 0.875rem; color: var(--text-light);">By: ${broadcast.author}</span>
                </div>
            </div>
        `;
    }).join('');
}

function handleBroadcastSubmit(e) {
    e.preventDefault();

    const priority = document.getElementById('broadcastPriority').value;
    const title = document.getElementById('broadcastTitle').value;
    const message = document.getElementById('broadcastMessage').value;
    const locationCheckboxes = document.querySelectorAll('#broadcastForm input[type="checkbox"]:checked');
    const locations = Array.from(locationCheckboxes).map(cb => cb.value);

    const newBroadcast = {
        id: broadcasts.length + 1,
        priority,
        title,
        message,
        locations: locations.length > 0 ? locations : ['all'],
        timestamp: new Date(),
        author: 'Admin'
    };

    broadcasts.unshift(newBroadcast);
    renderBroadcasts();
    closeModal('broadcastModal');
    document.getElementById('broadcastForm').reset();

    // Show emergency banner for critical broadcasts
    if (priority === 'critical') {
        showEmergencyBanner(message);
        updateLocationAlertsForBroadcast(locations);
    }

    showNotification('Broadcast sent successfully!', 'success');
}

function updateLocationAlertsForBroadcast(locations) {
    if (locations.includes('all')) {
        Object.keys(locationAlerts).forEach(loc => {
            locationAlerts[loc] = 'warning';
        });
    } else {
        locations.forEach(loc => {
            if (locationAlerts[loc]) {
                locationAlerts[loc] = 'warning';
            }
        });
    }
    updateMapDisplay();
    renderLocationAlerts();
}

// Hotlines
function initializeHotlines() {
    renderHotlines();
}

function renderHotlines() {
    const grid = document.getElementById('hotlineGrid');
    grid.innerHTML = hotlines.map(hotline => `
        <div class="hotline-card ${hotline.type}">
            <h3 class="hotline-name">${hotline.name}</h3>
            <div class="hotline-number">
                <a href="tel:${hotline.number.replace(/\D/g, '')}">${hotline.number}</a>
            </div>
            <p class="hotline-description">${hotline.description}</p>
            <div class="hotline-hours">Hours: ${hotline.hours}</div>
        </div>
    `).join('');
}

// Modals
function initializeModals() {
    // Close modals
    document.getElementById('closeIncidentModal').addEventListener('click', () => {
        closeModal('incidentModal');
    });

    document.getElementById('closeBroadcastModal').addEventListener('click', () => {
        closeModal('broadcastModal');
    });

    document.getElementById('cancelIncidentBtn').addEventListener('click', () => {
        closeModal('incidentModal');
    });

    document.getElementById('cancelBroadcastBtn').addEventListener('click', () => {
        closeModal('broadcastModal');
    });

    // Close on outside click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Emergency Banner
function checkForEmergencyBanner() {
    const criticalBroadcasts = broadcasts.filter(b => b.priority === 'critical' && 
        new Date() - b.timestamp < 24 * 60 * 60 * 1000); // Last 24 hours

    if (criticalBroadcasts.length > 0) {
        showEmergencyBanner(criticalBroadcasts[0].message);
    }
}

function showEmergencyBanner(message) {
    const banner = document.getElementById('emergencyBanner');
    const bannerText = document.getElementById('bannerText');
    bannerText.textContent = message;
    banner.style.display = 'block';
}

document.getElementById('closeBanner').addEventListener('click', () => {
    document.getElementById('emergencyBanner').style.display = 'none';
});

// Utility Functions
function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    return `${Math.floor(seconds / 86400)} days ago`;
}

function getLocationName(location) {
    const names = {
        library: 'Library',
        dormitory: 'Dormitory',
        cafeteria: 'Cafeteria',
        gymnasium: 'Gymnasium',
        parking: 'Parking Lot',
        admin: 'Admin Building',
        other: 'Other Location'
    };
    return names[location] || location;
}

function showNotification(message, type = 'info') {
    // Simple notification (can be enhanced)
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : '#3B82F6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Simulate real-time updates
setInterval(() => {
    // Randomly update location statuses (for demo)
    if (Math.random() > 0.95) {
        const locations = Object.keys(locationAlerts);
        const randomLocation = locations[Math.floor(Math.random() * locations.length)];
        if (locationAlerts[randomLocation] === 'safe') {
            locationAlerts[randomLocation] = 'warning';
            updateMapDisplay();
            renderLocationAlerts();
        }
    }
}, 30000); // Check every 30 seconds
