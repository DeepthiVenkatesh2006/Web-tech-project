const socket = io();

// Haversine formula to calculate distance between two coordinates
function haversine(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of Earth in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

let userLat = null;
let userLon = null;

// Dummy data for fallback (Electronic City, Bangalore) - Must match the server's initial data area for testing
const DUMMY_VEHICLES = [
    { id: 'bus_EC_01', line: 'EC-Express', lat: 12.8452, lng: 77.6600, current: 'Electronic City Phase 1', nextStop: 'Infosys Campus', eta: '5 min' },
    { id: 'bus_EC_02', line: 'TechPark Shuttle', lat: 12.8389, lng: 77.6712, current: 'Wipro Gate', nextStop: 'Electronic City Metro', eta: '8 min' },
    { id: 'bus_EC_03', line: 'Outer Ring Connector', lat: 12.8500, lng: 77.6550, current: 'Velankani Tech Park', nextStop: 'Hosur Road Junction', eta: '12 min' },
    { id: 'metro_YL_01', line: 'Yellow Line', current: 'EC Metro Station', nextStop: 'Bommasandra', eta: '3 min', lat: 12.8380, lng: 77.6715, updatedAt: new Date() },
    { id: 'vajra_01', line: 'Vajra V356C', current: 'Infosys Gate', nextStop: 'Silk Board', eta: '10 min', lat: 12.8460, lng: 77.6590, updatedAt: new Date() },
    { id: 'vajra_02', line: 'Vajra V505', current: 'Wipro Campus', nextStop: 'BTM Layout', eta: '15 min', lat: 12.8395, lng: 77.6700, updatedAt: new Date() }
];


// --- 1. Get User Location (Async Operation) ---
navigator.geolocation.getCurrentPosition(
    async (position) => {
        userLat = position.coords.latitude;
        userLon = position.coords.longitude;
        console.log("User location:", userLat, userLon);

        // Reverse Geocoding to show location in the header
        try {
            // Using Nominatim for reverse geocoding
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${userLat}&lon=${userLon}`);
            const data = await response.json();
            const place = data.address.city || data.address.town || data.address.village || 'Unknown Area';

            const locationInfo = document.getElementById('user-location-display');
            if (locationInfo) {
                locationInfo.textContent = `📍 You're near ${place} (${userLat.toFixed(4)}, ${userLon.toFixed(4)})`;
            }
        } catch (err) {
            console.error("Reverse geocoding failed, using raw coordinates.", err);
            document.getElementById('user-location-display').textContent = `📍 Location: ${userLat.toFixed(4)}, ${userLon.toFixed(4)}`;
        }
    },
    (error) => {
        console.error("Location access denied or failed:", error);
        const locationInfo = document.getElementById('user-location-display');
        if (locationInfo) {
            locationInfo.textContent = "⚠️ Location denied. Showing default data for Electronic City.";
        }
    }
);


// --- 2. Update Stats Function ---
const updateStats = (allVehicles, nearbyVehicles) => {
    const totalVehicles = allVehicles.length;
    const lines = new Set(allVehicles.map(v => v.line || 'Unknown'));
    const totalLines = lines.size;

    let totalMinutes = 0;
    let validEtas = 0;

    allVehicles.forEach(v => {
        const match = v.eta?.match(/(\d+)\s*min/);
        if (match) {
            totalMinutes += parseInt(match[1]);
            validEtas++;
        }
    });

    const avgEta = validEtas > 0 ? (totalMinutes / validEtas).toFixed(1) : 'N/A';

    // Update Overall Stats
    document.getElementById('stat-active-vehicles').textContent = `${nearbyVehicles.length} / ${totalVehicles}`; 
    document.getElementById('stat-total-lines').textContent = totalLines;
    document.getElementById('stat-avg-eta').textContent = `${avgEta} min`;

    // Update Alerts Card (Simple Random Simulation)
    const totalIncidents = Math.floor(Math.random() * 3);
    const critical = totalIncidents > 0 ? 1 : 0;
    const status = totalIncidents > 0 ? 'Degraded' : 'Operational';

    document.getElementById('alert-count').textContent = totalIncidents;
    document.getElementById('critical-alerts').textContent = critical;
    document.getElementById('system-status').textContent = status;

    const alertsCard = document.getElementById('alerts-card');
    // Change card color based on alerts
    alertsCard.style.backgroundColor = (totalIncidents > 0) ? '#e74c3c' : '#39b37a'; 
};


// --- 3. Socket.IO Listener (Main Data Processing Loop) ---
socket.on('vehicleData', (vehicles) => {
    let allVehicles = Array.isArray(vehicles) ? vehicles : [];
    let vehiclesToDisplay = [];

    // Filter live vehicles by proximity (15 km radius)
    if (userLat !== null && userLon !== null && allVehicles.length > 0) {
        vehiclesToDisplay = allVehicles.filter(v => 
            v.lat && v.lng && haversine(userLat, userLon, v.lat, v.lng) <= 15
        );
    } 
    
    // Fallback: Use dummy data if the database is empty or no nearby vehicles found
    if (allVehicles.length === 0 || vehiclesToDisplay.length === 0) {
        vehiclesToDisplay = DUMMY_VEHICLES;
        // Use dummy data for stats if the database was empty, otherwise use the database's full list
        if (allVehicles.length === 0) {
            allVehicles = DUMMY_VEHICLES;
        }
    }

    // Update Stats (uses the full list for total and the filtered list for active count)
    updateStats(allVehicles, vehiclesToDisplay);

    // --- Update Live Vehicle & Real-Time GPS Tracking ---
    const liveVehicle = vehiclesToDisplay[0];

    // Get all elements needed for the top-left card and the central GPS box
    const elements = {
        liveLine: document.getElementById('live-line'),
        liveStatus: document.getElementById('live-status'),
        liveNextStop: document.getElementById('live-next-stop'),
        liveEta: document.getElementById('live-eta'),
        liveCoordsId: document.getElementById('live-coords-id'),
        liveCoordsLineDisplay: document.getElementById('live-coords-line-display'),
        liveLat: document.getElementById('live-lat'),
        liveLon: document.getElementById('live-lon')
    };

    if (liveVehicle) {
        // Top-Left Card (Live Vehicle)
        elements.liveLine.textContent = liveVehicle.line || '--';
        elements.liveStatus.textContent = liveVehicle.current || 'Active';
        elements.liveNextStop.textContent = liveVehicle.nextStop || 'Unknown';
        elements.liveEta.textContent = liveVehicle.eta || 'N/A';

        // Real-Time GPS Tracking Box
        elements.liveCoordsId.textContent = liveVehicle.id || 'V-N/A'; 
        elements.liveCoordsLineDisplay.textContent = liveVehicle.line || '--'; 
        elements.liveLat.textContent = liveVehicle.lat?.toFixed(6) || 'N/A';
        elements.liveLon.textContent = liveVehicle.lng?.toFixed(6) || 'N/A';
    } else {
        // Handle case where no nearby vehicles are found
        elements.liveLine.textContent = 'None';
        elements.liveStatus.textContent = 'No active vehicles nearby.';
        elements.liveNextStop.textContent = 'N/A';
        elements.liveEta.textContent = 'N/A';
        
        elements.liveCoordsId.textContent = '--';
        elements.liveCoordsLineDisplay.textContent = '--';
        elements.liveLat.textContent = 'N/A';
        elements.liveLon.textContent = 'N/A';
    }

    // --- All Vehicle Status List ---
    const container = document.getElementById('vehicle-list');
    if (container) {
        container.innerHTML = ''; // Clear previous entries

        vehiclesToDisplay.forEach(v => {
            const lat = v.lat?.toFixed(6) || 'N/A';
            const lon = v.lng?.toFixed(6) || 'N/A';
            
            // Calculate distance to user, if location is known
            const distance = (userLat !== null && userLon !== null && v.lat && v.lng)
                ? `${haversine(userLat, userLon, v.lat, v.lng).toFixed(2)} km`
                : 'N/A';

            container.innerHTML += `
                <div class="vehicle-item">
                    <p><strong>ID:</strong> ${v.id || 'V-N/A'}</p>
                    <p><strong>Line:</strong> ${v.line || '--'}</p>
                    <p><strong>Current:</strong> ${v.current || 'Unknown'}</p>
                    <p><strong>Coords:</strong> ${lat}, ${lon}</p>
                    <p><strong>Next Stop:</strong> ${v.nextStop || 'Unknown'}</p>
                    <p><strong>ETA:</strong> ${v.eta || 'N/A'}</p>
                    <p><strong>Distance:</strong> ${distance}</p>
                </div>
            `;
        });
    } else {
        console.error("Element with ID 'vehicle-list' not found. Check client.html.");
    }
});
// Inside dashboard.js
document.addEventListener('DOMContentLoaded', () => {
    const logoutButton = document.getElementById('logout-button');
    
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            // 1. On Logout click, redirect to the Feedback Form page
            window.location.href = '/feedback'; 
        });
    }
});

// ... rest of your dashboard logic ...