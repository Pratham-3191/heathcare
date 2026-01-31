import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, HeartPulse } from 'lucide-react';
import Button, { cn } from '../components/ui/Button';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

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
                        <NavLink to="/appointments">
                            <Button size="sm">Book Appointment</Button>
                        </NavLink>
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
                        <NavLink to="/appointments" className="mt-2 text-center">
                            <Button className="w-full">Book Appointment</Button>
                        </NavLink>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navbar;
