import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Section from '../components/ui/Section';
import Card, { CardBody } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { contactInfo } from '../data/mockData';

const Contact = () => {
    return (
        <>
            <div className="bg-secondary-50 py-12 md:py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-4">Contact Us</h1>
                    <p className="text-lg text-secondary-500 max-w-2xl mx-auto">Get in touch with us for any inquiries or appointments.</p>
                </div>
            </div>

            <Section>
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Card className="p-2">
                            <CardBody>
                                <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                                <form className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-secondary-700 mb-2">Name</label>
                                            <input type="text" className="w-full px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="Your Name" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-secondary-700 mb-2">Email</label>
                                            <input type="email" className="w-full px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="your@email.com" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-secondary-700 mb-2">Subject</label>
                                        <input type="text" className="w-full px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="How can we help?" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-secondary-700 mb-2">Message</label>
                                        <textarea rows="5" className="w-full px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="Write your message here..."></textarea>
                                    </div>
                                    <Button className="w-full">Send Message</Button>
                                </form>
                            </CardBody>
                        </Card>
                    </motion.div>

                    {/* Contact Info & Map */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-8"
                    >
                        <div className="grid md:grid-cols-2 gap-6">
                            <Card className="bg-primary-50 border-primary-100">
                                <CardBody className="flex flex-col items-center text-center">
                                    <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-primary-600 mb-3 shadow-sm">
                                        <Phone className="h-5 w-5" />
                                    </div>
                                    <h3 className="font-semibold text-secondary-900 mb-1">Phone</h3>
                                    <p className="text-secondary-600 text-sm">{contactInfo.phone}</p>
                                </CardBody>
                            </Card>
                            <Card className="bg-primary-50 border-primary-100">
                                <CardBody className="flex flex-col items-center text-center">
                                    <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-primary-600 mb-3 shadow-sm">
                                        <Mail className="h-5 w-5" />
                                    </div>
                                    <h3 className="font-semibold text-secondary-900 mb-1">Email</h3>
                                    <p className="text-secondary-600 text-sm">{contactInfo.email}</p>
                                </CardBody>
                            </Card>
                        </div>

                        <Card>
                            <CardBody className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <MapPin className="h-5 w-5 text-primary-500 mt-1 shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-secondary-900">Address</h3>
                                        <p className="text-secondary-600">{contactInfo.address}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Clock className="h-5 w-5 text-primary-500 mt-1 shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-secondary-900">Working Hours</h3>
                                        <p className="text-secondary-600">{contactInfo.hours}</p>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>

                        {/* Map Placeholder */}
                        <div className="h-64 rounded-xl bg-secondary-100 flex items-center justify-center border border-secondary-200 overflow-hidden relative">
                            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000&h=600" className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale" alt="Map BG" />
                            <p className="text-secondary-500 font-medium relative z-10 bg-white/80 px-4 py-2 rounded-lg backdrop-blur-sm">Google Map Placeholder</p>
                        </div>
                    </motion.div>
                </div>
            </Section>
        </>
    );
};

export default Contact;
