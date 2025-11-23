import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="navbar glass">
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    అన్నదానం 🍲
                </Link>
                <div className="nav-links">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/add-location" className="nav-link">Add Location</Link>
                    <Link to="/subscription" className="nav-link">Plans</Link>

                    {user ? (
                        <div className="user-menu">
                            <span className="user-name">Hi, {user.name.split(' ')[0]}</span>
                            <button onClick={handleLogout} className="btn btn-outline btn-sm">Sign Out</button>
                        </div>
                    ) : (
                        <div className="auth-buttons">
                            <Link to="/login" className="nav-link">Login</Link>
                            <Link to="/signup" className="btn btn-primary">Get Started</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
