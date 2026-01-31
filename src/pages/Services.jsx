import React from 'react';
import { motion } from 'framer-motion';
import Section from '../components/ui/Section';
import Card, { CardBody, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { services } from '../data/mockData';
import * as LucideIcons from 'lucide-react';

const Services = () => {
    return (
        <>
            <div className="bg-secondary-50 py-12 md:py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-4">Our Services</h1>
                    <p className="text-lg text-secondary-500 max-w-2xl mx-auto">Expert medical care across multiple specialties.</p>
                </div>
            </div>

            <Section>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => {
                        const Icon = LucideIcons[service.icon] || LucideIcons.Activity;
                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Card className="h-full hover:shadow-lg transition-all duration-300">
                                    <CardHeader>
                                        <div className="h-14 w-14 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 mb-4">
                                            <Icon className="h-7 w-7" />
                                        </div>
                                        <CardTitle className="text-2xl">{service.title}</CardTitle>
                                    </CardHeader>
                                    <CardBody>
                                        <CardDescription className="text-base">{service.description}</CardDescription>
                                        <ul className="mt-6 space-y-2 text-sm text-secondary-600">
                                            <li className="flex items-center gap-2">
                                                <span className="h-1.5 w-1.5 rounded-full bg-primary-500"></span>
                                                Specialized diagnosis
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <span className="h-1.5 w-1.5 rounded-full bg-primary-500"></span>
                                                Advanced treatment plans
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <span className="h-1.5 w-1.5 rounded-full bg-primary-500"></span>
                                                Post-treatment care
                                            </li>
                                        </ul>
                                    </CardBody>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </Section>
        </>
    );
};

export default Services;
