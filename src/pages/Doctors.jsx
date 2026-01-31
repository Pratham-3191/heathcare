import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin } from 'lucide-react';
import Section from '../components/ui/Section';
import Card, { CardBody, CardFooter } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { doctors } from '../data/mockData';
import { Link } from 'react-router-dom';

const Doctors = () => {
    return (
        <>
            <div className="bg-secondary-50 py-12 md:py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-4">Our Specialists</h1>
                    <p className="text-lg text-secondary-500 max-w-2xl mx-auto">Meet our team of experienced and certified doctors.</p>
                </div>
            </div>

            <Section>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {doctors.map((doctor, index) => (
                        <motion.div
                            key={doctor.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="h-full flex flex-col hover:shadow-lg transition-all">
                                <div className="h-64 overflow-hidden bg-secondary-200">
                                    <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                                </div>
                                <CardBody className="text-center flex-grow">
                                    <h3 className="text-xl font-bold text-secondary-900">{doctor.name}</h3>
                                    <p className="text-primary-600 font-medium mb-2">{doctor.specialty}</p>
                                    <p className="text-secondary-500 text-sm">{doctor.experience}</p>
                                </CardBody>
                                <CardFooter className="flex justify-center gap-4 py-4 pb-4">
                                    <button className="text-secondary-400 hover:text-primary-500 transition-colors"><Facebook className="h-4 w-4" /></button>
                                    <button className="text-secondary-400 hover:text-primary-500 transition-colors"><Twitter className="h-4 w-4" /></button>
                                    <button className="text-secondary-400 hover:text-primary-500 transition-colors"><Linkedin className="h-4 w-4" /></button>
                                </CardFooter>
                                <div className="p-4 pt-0">
                                    <Link to="/appointments">
                                        <Button variant="outline" className="w-full">Book Appointment</Button>
                                    </Link>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </Section>
        </>
    );
};

export default Doctors;
