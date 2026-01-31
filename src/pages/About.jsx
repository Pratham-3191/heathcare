import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, ThumbsUp } from 'lucide-react';
import Section from '../components/ui/Section';
import Card, { CardBody } from '../components/ui/Card';

const About = () => {
    return (
        <>
            <div className="bg-secondary-50 py-12 md:py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-4">About Us</h1>
                    <p className="text-lg text-secondary-500 max-w-2xl mx-auto">Dedicated to providing the highest quality healthcare since 2010.</p>
                </div>
            </div>

            <Section>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1516574187841-693083f65225?auto=format&fit=crop&q=80&w=800&h=600"
                            alt="Medical Team Meeting"
                            className="rounded-2xl shadow-lg"
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h2 className="text-3xl font-bold mb-6">Our Mission & Vision</h2>
                        <p className="text-secondary-600 mb-4 leading-relaxed">
                            At Medicare Clinic, our mission is to enhance the health and well-being of our community by providing patient-centered healthcare with excellence and compassion.
                        </p>
                        <p className="text-secondary-600 mb-8 leading-relaxed">
                            We envision a future where advanced healthcare is accessible to everyone. Our team of professionals is continuously trained in the latest medical advancements to ensure you receive the best care possible.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {[
                                { icon: Award, label: 'Excellence', text: 'Top-tier medical care' },
                                { icon: Users, label: 'Community', text: 'Serving our people' },
                                { icon: ThumbsUp, label: 'Trust', text: 'Patient satisfaction' },
                            ].map((item, index) => (
                                <div key={index} className="text-center">
                                    <div className="mx-auto h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mb-3">
                                        <item.icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="font-semibold text-secondary-900">{item.label}</h3>
                                    <p className="text-xs text-secondary-500">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </Section>
        </>
    );
};

export default About;
