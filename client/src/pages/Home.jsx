import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import api from '../api';

// Fix for default Leaflet icon issues in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const center = [17.3850, 78.4867]; // Hyderabad

// Telugu Quotations about charity, kindness, and helping others
const teluguQuotes = [
    {
        telugu: "అన్నదానం పరం దానం",
        english: "Feeding the hungry is the greatest charity"
    },
    {
        telugu: "దానధర్మములు చేయువాడు ధన్యుడు",
        english: "Blessed is the one who practices charity"
    },
    {
        telugu: "ఆకలితో ఉన్నవారికి అన్నం పెట్టడం గొప్ప పుణ్యం",
        english: "Feeding the hungry is the greatest virtue"
    },
    {
        telugu: "దయ మానవత్వం యొక్క ఆభరణం",
        english: "Kindness is the ornament of humanity"
    },
    {
        telugu: "పంచుకోవడం శ్రేయస్సు తెచ్చును",
        english: "Sharing brings prosperity"
    },
    {
        telugu: "సేవ చేయడమే నిజమైన జీవితం",
        english: "Service is the true essence of life"
    },
    {
        telugu: "ఇతరులకు సహాయం చేయడం మన కర్తవ్యం",
        english: "Helping others is our duty"
    },
    {
        telugu: "దానం చేసేవాడు దేవుని చేరువ అవుతాడు",
        english: "The giver becomes closer to the divine"
    },
    {
        telugu: "కరుణ హృదయం యొక్క సంపద",
        english: "Compassion is the wealth of the heart"
    },
    {
        telugu: "నీ చేతులతో నీవు ఇతరులకు సహాయం చేయి",
        english: "Help others with your own hands"
    }
];

// Component to handle map movements
function MapController({ center, zoom }) {
    const map = useMap();

    useEffect(() => {
        if (center) {
            map.setView(center, zoom, { animate: true, duration: 1 });
        }
    }, [center, zoom, map]);

    return null;
}

const Home = () => {
    const [locations, setLocations] = useState([]);
    const [filteredLocations, setFilteredLocations] = useState([]);
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [mapCenter, setMapCenter] = useState(center);
    const [mapZoom, setMapZoom] = useState(13);
    const [districts, setDistricts] = useState([]);
    const [selectedDistrict, setSelectedDistrict] = useState('all');
    const [userLocation, setUserLocation] = useState(null);
    const [currentQuote, setCurrentQuote] = useState(teluguQuotes[0]);

    useEffect(() => {
        // Select a random quote on component mount
        const randomQuote = teluguQuotes[Math.floor(Math.random() * teluguQuotes.length)];
        setCurrentQuote(randomQuote);

        // Fetch locations
        api.get('/locations')
            .then(res => {
                setLocations(res.data);
                setFilteredLocations(res.data);

                // Extract unique districts from addresses
                const uniqueDistricts = [...new Set(
                    res.data.map(loc => {
                        // Try to extract district/area from address
                        const parts = loc.address.split(',');
                        return parts.length > 1 ? parts[parts.length - 2].trim() : parts[0].trim();
                    })
                )];
                setDistricts(uniqueDistricts);
            })
            .catch(err => console.error(err));

        // Get user's current location
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation([position.coords.latitude, position.coords.longitude]);
                },
                (error) => console.log('Location access denied:', error)
            );
        }
    }, []);

    // Filter locations by district
    const handleDistrictChange = (district) => {
        setSelectedDistrict(district);
        if (district === 'all') {
            setFilteredLocations(locations);
            setMapCenter(center);
            setMapZoom(13);
        } else {
            const filtered = locations.filter(loc =>
                loc.address.toLowerCase().includes(district.toLowerCase())
            );
            setFilteredLocations(filtered);

            // Center map on first location in filtered results
            if (filtered.length > 0) {
                setMapCenter([parseFloat(filtered[0].latitude), parseFloat(filtered[0].longitude)]);
                setMapZoom(14);
            }
        }
    };

    // Handle location click from list
    const handleLocationClick = (location) => {
        setSelectedLocation(location);
        setMapCenter([parseFloat(location.latitude), parseFloat(location.longitude)]);
        setMapZoom(16);

        // Scroll to map
        document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' });
    };

    // Get directions to location
    const getDirections = (location) => {
        if (userLocation) {
            const url = `https://www.google.com/maps/dir/?api=1&origin=${userLocation[0]},${userLocation[1]}&destination=${location.latitude},${location.longitude}`;
            window.open(url, '_blank');
        } else {
            alert('Please enable location access to get directions');
        }
    };

    return (
        <div className="home-page fade-in">
            <header className="hero" style={{
                textAlign: 'center',
                padding: '100px 20px 60px',
                background: 'transparent',
                position: 'relative'
            }}>
                <div className="container">
                    <div style={{
                        fontSize: '2.5rem',
                        fontWeight: '800',
                        marginBottom: '16px',
                        background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        textShadow: '0 4px 20px rgba(251, 191, 36, 0.3)',
                        letterSpacing: '1px',
                        animation: 'fadeIn 1s ease-in'
                    }}>
                        {currentQuote.telugu}
                    </div>
                    <p style={{
                        fontSize: '1.1rem',
                        color: 'rgba(255, 255, 255, 0.85)',
                        marginBottom: '32px',
                        fontStyle: 'italic',
                        animation: 'fadeIn 1.2s ease-in'
                    }}>
                        "{currentQuote.english}"
                    </p>
                    <h1 className="gradient-text" style={{
                        fontSize: '4rem',
                        marginBottom: '24px',
                        fontWeight: '800'
                    }}>
                        Share Food, Share Love ❤️
                    </h1>
                    <p style={{
                        fontSize: '1.4rem',
                        color: 'rgba(255, 255, 255, 0.95)',
                        maxWidth: '700px',
                        margin: '0 auto 48px',
                        fontWeight: '400',
                        lineHeight: '1.8'
                    }}>
                        Discover and share free food locations in your community.
                    </p>
                </div>
            </header>

            {/* District Filter */}
            <section className="container" style={{ padding: '20px', marginBottom: '20px' }}>
                <div className="card" style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                        <label style={{ fontWeight: '600', color: 'var(--dark)', fontSize: '1.1rem' }}>
                            🗺️ Filter by Area:
                        </label>
                        <select
                            value={selectedDistrict}
                            onChange={(e) => handleDistrictChange(e.target.value)}
                            style={{
                                padding: '12px 20px',
                                borderRadius: '50px',
                                border: '2px solid var(--primary)',
                                fontSize: '1rem',
                                fontWeight: '500',
                                cursor: 'pointer',
                                background: 'white',
                                color: 'var(--primary)',
                                minWidth: '200px'
                            }}
                        >
                            <option value="all">All Areas</option>
                            {districts.map((district, index) => (
                                <option key={index} value={district}>{district}</option>
                            ))}
                        </select>
                        <span style={{ color: 'var(--gray)', fontSize: '0.95rem' }}>
                            Showing {filteredLocations.length} location{filteredLocations.length !== 1 ? 's' : ''}
                        </span>
                    </div>
                </div>
            </section>

            <div className="container" style={{ padding: '0 20px 80px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>

                    {/* Locations List */}
                    <div style={{ maxHeight: '700px', overflowY: 'auto' }}>
                        <h3 className="gradient-text" style={{ fontSize: '1.8rem', marginBottom: '20px', fontWeight: '700' }}>
                            📍 Locations
                        </h3>
                        {filteredLocations.length === 0 ? (
                            <div className="card" style={{ padding: '32px', textAlign: 'center' }}>
                                <p style={{ color: 'var(--gray)', fontSize: '1.1rem' }}>
                                    No locations found in this area
                                </p>
                            </div>
                        ) : (
                            filteredLocations.map(location => (
                                <div
                                    key={location.id}
                                    className="card"
                                    onClick={() => handleLocationClick(location)}
                                    style={{
                                        marginBottom: '16px',
                                        cursor: 'pointer',
                                        padding: '20px',
                                        border: selectedLocation?.id === location.id ? '2px solid var(--primary)' : '1px solid rgba(255, 255, 255, 0.6)',
                                        background: selectedLocation?.id === location.id ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)' : 'rgba(255, 255, 255, 0.95)'
                                    }}
                                >
                                    <h4 style={{ color: 'var(--primary)', marginBottom: '8px', fontSize: '1.1rem', fontWeight: '600' }}>
                                        {location.name}
                                    </h4>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--gray)', marginBottom: '8px' }}>
                                        {location.description}
                                    </p>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--dark)', marginBottom: '12px' }}>
                                        <p style={{ marginBottom: '4px' }}>📍 {location.address}</p>
                                        <p>🏷️ {location.type}</p>
                                    </div>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            getDirections(location);
                                        }}
                                        className="btn btn-primary btn-sm"
                                        style={{ width: '100%', fontSize: '0.9rem' }}
                                    >
                                        🧭 Get Directions
                                    </button>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Map */}
                    <div id="map-section">
                        <h3 className="gradient-text" style={{ fontSize: '1.8rem', marginBottom: '20px', fontWeight: '700' }}>
                            🗺️ Map View
                        </h3>
                        <div className="card" style={{ padding: '12px', overflow: 'hidden', height: '700px' }}>
                            <MapContainer
                                center={mapCenter}
                                zoom={mapZoom}
                                style={{
                                    height: '100%',
                                    width: '100%',
                                    borderRadius: '16px',
                                    zIndex: 1
                                }}
                            >
                                <MapController center={mapCenter} zoom={mapZoom} />
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />

                                {/* User location marker */}
                                {userLocation && (
                                    <Marker position={userLocation} icon={L.icon({
                                        iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAiIGhlaWdodD0iMzAiIHZpZXdCb3g9IjAgMCAzMCAzMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIxNSIgY3k9IjE1IiByPSIxMCIgZmlsbD0iIzM0ODhmZiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzIi8+PC9zdmc+',
                                        iconSize: [30, 30],
                                        iconAnchor: [15, 15]
                                    })}>
                                        <Popup>
                                            <div style={{ textAlign: 'center', padding: '4px' }}>
                                                <strong>📍 Your Location</strong>
                                            </div>
                                        </Popup>
                                    </Marker>
                                )}

                                {/* Location markers */}
                                {filteredLocations.map(location => (
                                    <Marker
                                        key={location.id}
                                        position={[parseFloat(location.latitude), parseFloat(location.longitude)]}
                                        eventHandlers={{
                                            click: () => {
                                                setSelectedLocation(location);
                                            }
                                        }}
                                    >
                                        <Popup>
                                            <div style={{ minWidth: '220px', padding: '8px' }}>
                                                <h3 style={{
                                                    color: 'var(--primary)',
                                                    margin: '0 0 8px 0',
                                                    fontSize: '1.1rem',
                                                    fontWeight: '700'
                                                }}>
                                                    {location.name}
                                                </h3>
                                                <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: 'var(--gray)' }}>
                                                    {location.description}
                                                </p>
                                                <div style={{ fontSize: '13px', color: 'var(--dark)', marginBottom: '12px' }}>
                                                    <p style={{ margin: '4px 0' }}>
                                                        <strong style={{ color: 'var(--primary)' }}>📍</strong> {location.address}
                                                    </p>
                                                    <p style={{ margin: '4px 0' }}>
                                                        <strong style={{ color: 'var(--secondary)' }}>🏷️</strong> {location.type}
                                                    </p>
                                                    {location.contact_info && (
                                                        <p style={{ margin: '4px 0' }}>
                                                            <strong style={{ color: 'var(--accent)' }}>📞</strong> {location.contact_info}
                                                        </p>
                                                    )}
                                                </div>
                                                <button
                                                    onClick={() => getDirections(location)}
                                                    style={{
                                                        width: '100%',
                                                        padding: '8px',
                                                        background: 'var(--gradient-primary)',
                                                        color: 'white',
                                                        border: 'none',
                                                        borderRadius: '8px',
                                                        cursor: 'pointer',
                                                        fontWeight: '600',
                                                        fontSize: '0.9rem'
                                                    }}
                                                >
                                                    🧭 Get Directions
                                                </button>
                                            </div>
                                        </Popup>
                                    </Marker>
                                ))}
                            </MapContainer>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Home;
