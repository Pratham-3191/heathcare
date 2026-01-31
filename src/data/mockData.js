import {
    Activity,
    Heart,
    Stethoscope,
    Baby,
    Brain,
    Smile,
    Phone,
    MapPin,
    Mail,
    Clock
} from "lucide-react";


export const services = [
    {
        id: 1,
        title: 'General Medicine',
        description: 'Comprehensive healthcare for adults, focusing on disease prevention and management.',
        icon: 'Stethoscope',
    },
    {
        id: 2,
        title: 'Cardiology',
        description: 'Expert care for your heart, from diagnostics to advanced treatments.',
        icon: 'Heart',
    },
    {
        id: 3,
        title: 'Pediatrics',
        description: 'Compassionate care for infants, children, and adolescents.',
        icon: 'Baby',
    },
    {
        id: 4,
        title: 'Orthopedics',
        description: 'Specialized treatment for bone, joint, and muscle conditions.',
        icon: 'Activity',
    },
    {
        id: 5,
        title: 'Neurology',
        description: 'Diagnosis and treatment of nervous system disorders.',
        icon: 'Brain',
    },
    {
        id: 6,
        title: 'Dermatology',
        description: 'Expert skin care for cosmetic and medical conditions.',
        icon: 'Smile',
    },
];

export const doctors = [
    {
        id: 1,
        name: 'Dr. Sarah Johnson',
        specialty: 'Cardiologist',
        experience: '15 Years Experience',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300',
    },
    {
        id: 2,
        name: 'Dr. Michael Chen',
        specialty: 'Pediatrician',
        experience: '10 Years Experience',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300',
    },
    {
        id: 3,
        name: 'Dr. Emily Davis',
        specialty: 'Orthopedic Surgeon',
        experience: '12 Years Experience',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300',
    },
    {
        id: 4,
        name: 'Dr. James Wilson',
        specialty: 'General Practitioner',
        experience: '8 Years Experience',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300',
    },
];

export const testimonials = [
    {
        id: 1,
        name: 'Alice Brown',
        text: 'The staff was incredibly welcoming and Dr. Johnson took the time to explain everything clearly. Highly recommend!',
        rating: 5,
    },
    {
        id: 2,
        name: 'David Smith',
        text: 'Modern facilities and professional service. Booking an appointment was seamless.',
        rating: 5,
    },
    {
        id: 3,
        name: 'Karen White',
        text: 'Clean clinic and very attentive nurses. Felt very safe and well taken care of.',
        rating: 4,
    },
];

export const contactInfo = {
    address: '123 Medical Plaza, Health City, HC 90210',
    phone: '+1 (555) 123-4567',
    email: 'contact@medicareclinic.com',
    hours: 'Mon - Fri: 8:00 AM - 8:00 PM, Sat: 9:00 AM - 5:00 PM',
};
