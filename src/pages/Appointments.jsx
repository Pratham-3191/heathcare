import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Section from '../components/ui/Section';
import Card, { CardBody } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Calendar, Clock, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { services } from '../data/mockData';

const Appointments = () => {
    const [status, setStatus] = useState('idle'); // idle, submitting, success

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setStatus('success');
        }, 1500);
    };

    return (
        <>
            <div className="bg-secondary-50 py-12 md:py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-4">Book an Appointment</h1>
                    <p className="text-lg text-secondary-500 max-w-2xl mx-auto">Schedule your visit with our specialists online.</p>
                </div>
            </div>

            <Section>
                <div className="max-w-3xl mx-auto">
                    {status === 'success' ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-green-50 border border-green-200 rounded-xl p-8 text-center"
                        >
                            <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                                <Calendar className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-green-800 mb-2">Appointment Requested!</h3>
                            <p className="text-green-700 mb-6">Thank you. We have received your appointment request. Our team will contact you shortly to confirm.</p>
                            <Button onClick={() => setStatus('idle')}>Book Another</Button>
                        </motion.div>
                    ) : (
                        <Card>
                            <CardBody>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="flex items-center gap-2 text-sm font-medium text-secondary-700">
                                                <User className="h-4 w-4" /> Name
                                            </label>
                                            <input required type="text" className="w-full px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none" placeholder="Your Full Name" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="flex items-center gap-2 text-sm font-medium text-secondary-700">
                                                <Mail className="h-4 w-4" /> Email
                                            </label>
                                            <input required type="email" className="w-full px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none" placeholder="your@email.com" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="flex items-center gap-2 text-sm font-medium text-secondary-700">
                                                <Phone className="h-4 w-4" /> Phone Number
                                            </label>
                                            <input required type="tel" className="w-full px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none" placeholder="+1 (555) 000-0000" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="flex items-center gap-2 text-sm font-medium text-secondary-700">
                                                <MessageSquare className="h-4 w-4" /> Department
                                            </label>
                                            <select required className="w-full px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white">
                                                <option value="" disabled selected>Select Department</option>
                                                {services.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="flex items-center gap-2 text-sm font-medium text-secondary-700">
                                                <Calendar className="h-4 w-4" /> Preferred Date
                                            </label>
                                            <input required type="date" className="w-full px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="flex items-center gap-2 text-sm font-medium text-secondary-700">
                                                <Clock className="h-4 w-4" /> Preferred Time
                                            </label>
                                            <select className="w-full px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white">
                                                <option>Morning (9AM - 12PM)</option>
                                                <option>Afternoon (12PM - 4PM)</option>
                                                <option>Evening (4PM - 8PM)</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-secondary-700">Additional Message</label>
                                        <textarea className="w-full px-4 py-2 border border-secondary-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none" rows="4" placeholder="Briefly describe your symptoms or reason for visit..."></textarea>
                                    </div>

                                    <Button type="submit" disabled={status === 'submitting'} className="w-full size-lg">
                                        {status === 'submitting' ? 'Booking...' : 'Confirm Appointment'}
                                    </Button>
                                </form>
                            </CardBody>
                        </Card>
                    )}
                </div>
            </Section>
        </>
    );
};

export default Appointments;
