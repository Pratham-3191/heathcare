import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { Menu, X, HeartPulse, User } from 'lucide-react';
import Button, { cn } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { user, logout } = useAuth();

    const toggleMenu = () => setIsOpen(!isOpen);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Doctors', path: '/doctors' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4"
            )}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between">
                    <NavLink to="/" className="flex items-center gap-2 text-primary-600 hover:text-primary-700 transition-colors">
                        <HeartPulse className="h-8 w-8" />
                        <span className="text-xl md:text-2xl font-bold text-secondary-900">Medicare<span className="text-primary-500">Clinic</span></span>
                    </NavLink>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) =>
                                    cn(
                                        "text-sm font-medium transition-colors hover:text-primary-600",
                                        isActive ? "text-primary-600" : "text-secondary-600"
                                    )
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}

                        <div className="flex items-center gap-4 pl-4 border-l border-secondary-200">
                            {user ? (
                                <div className="flex items-center gap-4">
                                    <Link to="/dashboard" className="text-sm font-medium text-secondary-700 hover:text-primary-600 flex items-center gap-2">
                                        <div className="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                                            <User className="h-4 w-4" />
                                        </div>
                                        Dashboard
                                    </Link>
                                </div>
                            ) : (
                                <>
                                    <Link to="/login" className="text-sm font-medium text-secondary-600 hover:text-primary-600">
                                        Log In
                                    </Link>
                                    <Link to="/signup">
                                        <Button size="sm">Sign Up</Button>
                                    </Link>
                                </>
                            )}
                            <Link to="/appointments">
                                <Button size="sm" variant={user ? "default" : "outline"}>Book Now</Button>
                            </Link>
                        </div>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-secondary-600 hover:text-primary-600 transition-colors"
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Overlay */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-secondary-100 shadow-lg p-4 animate-in slide-in-from-top-5">
                    <nav className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) =>
                                    cn(
                                        "text-base font-medium py-2 px-4 rounded-lg transition-colors hover:bg-secondary-50",
                                        isActive ? "text-primary-600 bg-primary-50" : "text-secondary-600"
                                    )
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <div className="border-t border-secondary-100 pt-4 flex flex-col gap-3">
                            {user ? (
                                <>
                                    <Link to="/dashboard" className="flex items-center gap-2 py-2 px-4 rounded-lg hover:bg-secondary-50 text-secondary-700 font-medium">
                                        <User className="h-4 w-4" /> Dashboard
                                    </Link>
                                    <button onClick={logout} className="text-left py-2 px-4 rounded-lg hover:bg-red-50 text-red-600 font-medium">
                                        Log Out
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-center py-2 text-secondary-600 font-medium">Log In</Link>
                                    <Link to="/signup">
                                        <Button className="w-full">Sign Up</Button>
                                    </Link>
                                </>
                            )}
                            <Link to="/appointments">
                                <Button className="w-full" variant="outline">Book Appointment</Button>
                            </Link>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navbar;
