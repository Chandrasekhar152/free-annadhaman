import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        api.post('/auth/signup', formData)
            .then(res => {
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('user', JSON.stringify(res.data.user));
                navigate('/');
                window.location.reload(); // Refresh to update navbar
            })
            .catch(err => {
                setError(err.response?.data?.message || 'Signup failed. Please try again.');
            })
            .finally(() => {
                setLoading(false);
            });
    };

    return (
        <div className="container fade-in" style={{
            minHeight: '85vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 20px'
        }}>
            <div className="card" style={{
                width: '100%',
                maxWidth: '520px',
                padding: '48px',
                background: 'rgba(255, 255, 255, 0.98)'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '36px' }}>
                    <div style={{
                        fontSize: '3rem',
                        marginBottom: '16px',
                        filter: 'drop-shadow(0 4px 8px rgba(236, 72, 153, 0.2))'
                    }}>
                        🚀
                    </div>
                    <h2 className="gradient-text" style={{ fontSize: '2.2rem', marginBottom: '12px', fontWeight: '800' }}>
                        Join Our Community
                    </h2>
                    <p style={{ color: 'var(--gray)', fontSize: '1.05rem' }}>
                        Create your account and start making a difference
                    </p>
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
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Phone Number (Optional)</label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 98765 43210"
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create a strong password"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', marginTop: '12px', fontSize: '1.05rem', padding: '16px' }}
                        disabled={loading}
                    >
                        {loading ? '🔄 Creating Account...' : '✨ Create Account'}
                    </button>
                </form>

                <div style={{
                    textAlign: 'center',
                    marginTop: '32px',
                    paddingTop: '24px',
                    borderTop: '1px solid var(--gray-light)'
                }}>
                    <p style={{ color: 'var(--gray)', fontSize: '0.95rem' }}>
                        Already have an account?{' '}
                        <Link to="/login" style={{
                            color: 'var(--primary)',
                            fontWeight: '600',
                            textDecoration: 'underline'
                        }}>
                            Sign in here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
