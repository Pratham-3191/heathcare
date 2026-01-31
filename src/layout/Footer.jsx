import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-secondary-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand & Description */}
                    <div>
                        <Link to="/" className="flex items-center gap-2 text-primary-400 mb-6">
                            <HeartPulse className="h-8 w-8" />
                            <span className="text-2xl font-bold text-white">Medicare<span className="text-primary-400">Clinic</span></span>
                        </Link>
                        <p className="text-secondary-400 mb-6 leading-relaxed">
                            Providing compassionate, cutting-edge healthcare to our community. Your health is our priority.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="p-2 bg-secondary-800 rounded-full hover:bg-primary-500 transition-colors text-white">
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
                        <ul className="space-y-4">
                            {[
                                { name: 'Home', path: '/' },
                                { name: 'About Us', path: '/about' },
                                { name: 'Services', path: '/services' },
                                { name: 'Doctors', path: '/doctors' },
                                { name: 'Appointments', path: '/appointments' },
                                { name: 'Contact', path: '/contact' },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-secondary-400 hover:text-primary-400 transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-white">Our Services</h4>
                        <ul className="space-y-4">
                            {['Cardiology', 'Pediatrics', 'Orthopedics', 'Neurology', 'Dermatology', 'General Medicine'].map((service) => (
                                <li key={service} className="text-secondary-400">
                                    {service}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-white">Contact Us</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4 text-secondary-400">
                                <MapPin className="h-6 w-6 text-primary-400 shrink-0" />
                                <span>123 Medical Plaza, Health City,<br />HC 90210</span>
                            </li>
                            <li className="flex items-center gap-4 text-secondary-400">
                                <Phone className="h-5 w-5 text-primary-400 shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-4 text-secondary-400">
                                <Mail className="h-5 w-5 text-primary-400 shrink-0" />
                                <span>contact@medicareclinic.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-secondary-800 pt-8 text-center text-secondary-500 text-sm">
                    <p>© {new Date().getFullYear()} Medicare Clinic. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
