import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardBody, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import Section from '../components/ui/Section';
import { services, testimonials } from '../data/mockData';
import * as LucideIcons from 'lucide-react';

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
};

const stagger = {
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
};

const Home = () => {
    const featuredServices = services.slice(0, 4);

    return (
        <>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary-50 to-white pt-20 pb-20 md:pt-32 md:pb-32 overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                                </span>
                                Accepting New Patients
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-900 leading-tight mb-6">
                                Caring for Your Health, <br />
                                <span className="text-primary-500">Every Step of the Way</span>
                            </h1>
                            <p className="text-lg text-secondary-500 mb-8 leading-relaxed max-w-lg">
                                Experience world-class healthcare with our team of expert doctors and state-of-the-art facilities. Your well-being is our mission.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/appointments">
                                    <Button size="lg" className="w-full sm:w-auto gap-2">
                                        Book Appointment <ArrowRight className="h-5 w-5" />
                                    </Button>
                                </Link>
                                <Link to="/services">
                                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                        View Services
                                    </Button>
                                </Link>
                            </div>

                            <div className="mt-12 flex items-center gap-8">
                                <div>
                                    <p className="text-3xl font-bold text-secondary-900">15+</p>
                                    <p className="text-sm text-secondary-500">Years Experience</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-secondary-900">50+</p>
                                    <p className="text-sm text-secondary-500">Expert Doctors</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-secondary-900">10k+</p>
                                    <p className="text-sm text-secondary-500">Happy Patients</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative hidden md:block"
                        >
                            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary-200/30 to-blue-200/30 rounded-full blur-3xl"></div>
                            <img
                                src="https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&q=80&w=800&h=800"
                                alt="Doctor with patient"
                                className="relative rounded-3xl shadow-2xl object-cover z-10"
                            />
                            {/* Floating Card */}
                            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl z-20 flex items-center gap-4 animate-bounce-slow">
                                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                    <Star className="h-6 w-6 fill-current" />
                                </div>
                                <div>
                                    <p className="font-bold text-secondary-900">4.9/5.0</p>
                                    <p className="text-xs text-secondary-500">Patient Ratings</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <Section id="services">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Medical Services</h2>
                    <p className="text-secondary-500">We provide a wide range of medical services to ensure your health fits your lifestyle.</p>
                </div>

                <motion.div
                    variants={stagger}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {featuredServices.map((service) => {
                        const Icon = LucideIcons[service.icon] || LucideIcons.Activity;
                        return (
                            <motion.div key={service.id} variants={fadeInUp}>
                                <Card className="h-full hover:-translate-y-1 transition-transform duration-300">
                                    <CardHeader>
                                        <div className="h-12 w-12 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600 mb-4">
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <CardTitle>{service.title}</CardTitle>
                                    </CardHeader>
                                    <CardBody>
                                        <CardDescription>{service.description}</CardDescription>
                                    </CardBody>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>

                <div className="text-center mt-12">
                    <Link to="/services">
                        <Button variant="outline">View All Services</Button>
                    </Link>
                </div>
            </Section>

            {/* Why Choose Us */}
            <Section background="gray">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1 relative">
                        <img
                            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800&h=600"
                            alt="Modern Medical Equipment"
                            className="rounded-2xl shadow-xl"
                        />
                        <div className="absolute -bottom-6 -right-6 h-32 w-32 bg-primary-500 rounded-2xl -z-10 hidden md:block"></div>
                    </div>
                    <div className="order-1 md:order-2">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Us?</h2>
                        <p className="text-secondary-500 mb-8">
                            We are committed to providing the best possible care for you and your family. Our clinic stands out for its excellence and compassion.
                        </p>

                        <ul className="space-y-4">
                            {[
                                'Highly qualified and certified doctors',
                                'Modern technology and equipment',
                                '24/7 Emergency support available',
                                'Patient-centered approach',
                                'Affordable and transparent pricing'
                            ].map((item, index) => (
                                <li key={index} className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-primary-500 shrink-0" />
                                    <span className="text-secondary-700 font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <Link to="/about">
                            <Button className="mt-8">Learn More About Us</Button>
                        </Link>
                    </div>
                </div>
            </Section>

            {/* Testimonials */}
            <Section>
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Patients Say</h2>
                    <p className="text-secondary-500">Real stories from our patients about their experiences with us.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <Card key={testimonial.id} className="bg-secondary-50 border-none">
                            <CardBody className="flex flex-col h-full">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-4 w-4 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                                        />
                                    ))}
                                </div>
                                <p className="text-secondary-600 mb-6 italic flex-grow">"{testimonial.text}"</p>
                                <div>
                                    <p className="font-bold text-secondary-900">{testimonial.name}</p>
                                    <p className="text-xs text-secondary-500">Patient</p>
                                </div>
                            </CardBody>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* CTA Section */}
            <Section background="primary" className="bg-primary-600 text-center text-white rounded-none">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Prioritize Your Health?</h2>
                <p className="text-primary-100 mb-8 max-w-2xl mx-auto">Book an appointment today and take the first step towards a healthier, happier life.</p>
                <Link to="/appointments">
                    <Button size="lg" className="bg-white text-primary-600 hover:bg-primary-50 border-transparent">
                        Book Now
                    </Button>
                </Link>
            </Section>
        </>
    );
};

export default Home;
