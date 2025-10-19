import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaUser, FaSearch, FaShoppingCart, FaBell, FaChevronDown } from 'react-icons/fa';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import LogoutButton from './LogoutButton';
import './Navbar.css'; // We'll create this CSS file

const Navbar = ({ isUser }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeLink, setActiveLink] = useState('/');

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Update active link based on current route
    useEffect(() => {
        setActiveLink(location.pathname);
    }, [location.pathname]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleLogin = () => {
        navigate('/login');
    };

    const navLinks = [
        // { path: '/', label: 'Home' },
        // { path: '/products', label: 'Products' },
        // { path: '/services', label: 'Services' },
        // { path: '/about', label: 'About' },
        // { path: '/contact', label: 'Contact' },
    ];

    return (
        <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
            <div className="navbar-container">
                {/* Logo with animation */}
                <div className="navbar-brand">
                    <div className="logo-wrapper">
                        {/* <img 
                            className="logo" 
                            src="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg" 
                            alt="Logo" 
                        /> */}
                        <span className="brand-text">Pitch Craft</span>
                    </div>
                </div>

                {/* Desktop Navigation */}
                <div className="navbar-links">
                    <div className="nav-links-container">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`nav-link ${activeLink === link.path ? 'nav-link-active' : ''}`}
                            >
                                <span className="nav-link-text">{link.label}</span>
                                <div className="nav-link-underline"></div>
                            </Link>
                        ))}
                        {!isUser && (
                            <Link
                                to="/signup"
                                className={`nav-link ${activeLink === '/signup' ? 'nav-link-active' : ''}`}
                            >
                                <span className="nav-link-text">Signup</span>
                                <div className="nav-link-underline"></div>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Desktop Right Side */}
                <div className="navbar-actions">
                    {/* Search with animation */}
                    <div className="search-container">
                        {/* <FaSearch className="search-icon" /> */}
                        {/* <input 
                            type="text" 
                            placeholder="Search..." 
                            className="search-input"
                        /> */}
                    </div>

                    {/* User Section */}
                    {isUser ? (
                        <div className="user-section">
                            <div className="user-info">
                                <div className="user-avatar">
                                    <FaUser className="user-icon" />
                                </div>
                                <span className="user-email">{isUser.email}</span>
                                <FaChevronDown className="dropdown-arrow" />
                            </div>
                            <div className="dropdown-menu">
                                <LogoutButton />
                            </div>
                        </div>
                    ) : (
                        <button
                            onClick={handleLogin}
                            className="login-btn"
                        >
                            <span className="btn-text">Login</span>
                            <div className="btn-shine"></div>
                        </button>
                    )}

                    {/* Mobile Menu Button */}
                    <button
                        onClick={toggleMenu}
                        className="mobile-menu-btn"
                    >
                        <div className={`menu-icon ${isMenuOpen ? 'menu-icon-open' : ''}`}>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </button>
                </div>

                {/* Mobile Navigation Menu */}
                <div className={`mobile-menu ${isMenuOpen ? 'mobile-menu-open' : ''}`}>
                    <div className="mobile-menu-content">
                        {/* Search in mobile */}
                        <div className="mobile-search">
                            <FaSearch className="mobile-search-icon" />
                            <input 
                                type="text" 
                                placeholder="Search..." 
                                className="mobile-search-input"
                            />
                        </div>

                        {/* Mobile Navigation Links */}
                        <div className="mobile-nav-links">
                            {navLinks.map((link, index) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`mobile-nav-link ${activeLink === link.path ? 'mobile-nav-link-active' : ''}`}
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <span className="mobile-link-text">{link.label}</span>
                                    <div className="mobile-link-dot"></div>
                                </Link>
                            ))}
                            {!isUser && (
                                <Link
                                    to="/signup"
                                    className={`mobile-nav-link ${activeLink === '/signup' ? 'mobile-nav-link-active' : ''}`}
                                    style={{ animationDelay: `${navLinks.length * 0.1}s` }}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <span className="mobile-link-text">Signup</span>
                                    <div className="mobile-link-dot"></div>
                                </Link>
                            )}
                        </div>

                        {/* Mobile Auth Section */}
                        <div className="mobile-auth-section">
                            {isUser ? (
                                <div className="mobile-user-info">
                                    <div className="mobile-user-avatar">
                                        <FaUser className="mobile-user-icon" />
                                    </div>
                                    <div className="mobile-user-details">
                                        <span className="mobile-user-email">{isUser.email}</span>
                                        <span className="mobile-user-status">Online</span>
                                    </div>
                                    <LogoutButton />
                                </div>
                            ) : (
                                <button
                                    onClick={() => {
                                        handleLogin();
                                        setIsMenuOpen(false);
                                    }}
                                    className="mobile-login-btn"
                                >
                                    <span>Login to Account</span>
                                    <div className="btn-arrow">→</div>
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Backdrop for mobile menu */}
                {isMenuOpen && (
                    <div 
                        className="mobile-backdrop"
                        onClick={() => setIsMenuOpen(false)}
                    ></div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;