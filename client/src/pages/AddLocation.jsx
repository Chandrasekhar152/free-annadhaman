import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const AddLocation = () => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        address: '',
        type: 'community',
        contact_info: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [selectedCoords, setSelectedCoords] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('You must be logged in to add a location.');
            navigate('/login');
        }
    }, [navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Fetch address suggestions as user types
    const handleAddressChange = async (e) => {
        const value = e.target.value;
        setFormData({ ...formData, address: value });
        setSelectedCoords(null);

        if (value.length > 2) {
            try {
                const response = await fetch(
                    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(value)}&limit=5`
                );
                const data = await response.json();
                setSuggestions(data);
                setShowSuggestions(true);
            } catch (err) {
                console.error('Error fetching suggestions:', err);
            }
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    };

    // Handle suggestion selection
    const handleSuggestionClick = (suggestion) => {
        setFormData({ ...formData, address: suggestion.display_name });
        setSelectedCoords({ lat: suggestion.lat, lon: suggestion.lon });
        setSuggestions([]);
        setShowSuggestions(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            let lat, lon;

            // Use selected coordinates if available
            if (selectedCoords) {
                lat = selectedCoords.lat;
                lon = selectedCoords.lon;
            } else {
                // Otherwise, geocode the address
                const geocodeRes = await fetch(
                    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(formData.address)}`
                );
                const geocodeData = await geocodeRes.json();

                if (geocodeData.length === 0) {
                    throw new Error('Could not find coordinates for this address. Please select from suggestions or try a more specific address.');
                }

                lat = geocodeData[0].lat;
                lon = geocodeData[0].lon;
            }

            const locationData = {
                ...formData,
                latitude: lat,
                longitude: lon
            };

            await api.post('/locations', locationData);
            navigate('/');
        } catch (err) {
            console.error(err);
            if (err.response && err.response.status === 401) {
                setError('Unauthorized. Please login again.');
                setTimeout(() => navigate('/login'), 2000);
            } else {
                setError(err.message || err.response?.data?.message || 'Failed to add location');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container fade-in" style={{ marginTop: '60px', marginBottom: '60px', maxWidth: '750px' }}>
            <div className="card" style={{ background: 'rgba(255, 255, 255, 0.98)' }}>
                <div style={{ textAlign: 'center', marginBottom: '36px' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📍</div>
                    <h2 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: '800' }}>Add New Location</h2>
                    <p style={{ color: 'var(--gray)', fontSize: '1.1rem' }}>Help others find free food by adding a location.</p>
                </div>

                {error && (
                    <div style={{
                        background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
                        color: '#dc2626',
                        padding: '14px 18px',
                        borderRadius: '12px',
                        marginBottom: '24px',
                        textAlign: 'center',
                        fontWeight: '500',
                        border: '1px solid #fca5a5'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Location Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g., Sai Baba Temple Annadhanam"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="What kind of food is served? What are the timings?"
                            rows="3"
                            style={{ resize: 'vertical' }}
                        />
                    </div>

                    <div className="form-group" style={{ position: 'relative' }}>
                        <label>Address / Area</label>
                        <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleAddressChange}
                            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                            placeholder="Start typing an address..."
                            required
                            autoComplete="off"
                        />

                        {/* Suggestions Dropdown */}
                        {showSuggestions && suggestions.length > 0 && (
                            <div style={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                right: 0,
                                background: 'white',
                                border: '2px solid var(--primary-light)',
                                borderRadius: '12px',
                                marginTop: '4px',
                                maxHeight: '300px',
                                overflowY: 'auto',
                                zIndex: 1000,
                                boxShadow: '0 8px 24px rgba(99, 102, 241, 0.2)'
                            }}>
                                {suggestions.map((suggestion, index) => (
                                    <div
                                        key={index}
                                        onClick={() => handleSuggestionClick(suggestion)}
                                        style={{
                                            padding: '12px 16px',
                                            cursor: 'pointer',
                                            borderBottom: index < suggestions.length - 1 ? '1px solid var(--gray-light)' : 'none',
                                            transition: 'background 0.2s ease',
                                            fontSize: '0.95rem'
                                        }}
                                        onMouseEnter={(e) => e.target.style.background = 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)'}
                                        onMouseLeave={(e) => e.target.style.background = 'transparent'}
                                    >
                                        <div style={{ fontWeight: '500', color: 'var(--dark)', marginBottom: '2px' }}>
                                            📍 {suggestion.display_name.split(',')[0]}
                                        </div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--gray)' }}>
                                            {suggestion.display_name}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <small style={{
                            color: selectedCoords ? 'var(--success)' : 'var(--primary)',
                            fontSize: '0.85rem',
                            marginTop: '8px',
                            display: 'block',
                            fontWeight: '500'
                        }}>
                            {selectedCoords ? '✅ Location selected! Coordinates ready.' : '💡 Type to see address suggestions'}
                        </small>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div className="form-group">
                            <label>Type</label>
                            <select name="type" value={formData.type} onChange={handleChange}>
                                <option value="temple">🛕 Temple</option>
                                <option value="community">🍲 Community Kitchen</option>
                                <option value="ngo">🤝 NGO</option>
                                <option value="other">📌 Other</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Contact Info (Optional)</label>
                            <input
                                type="text"
                                name="contact_info"
                                value={formData.contact_info}
                                onChange={handleChange}
                                placeholder="Phone or Website"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', marginTop: '16px', fontSize: '1.1rem', padding: '16px' }}
                        disabled={loading}
                    >
                        {loading ? '🔄 Adding Location...' : '✨ Add Location'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddLocation;
