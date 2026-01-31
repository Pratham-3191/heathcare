import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, User, Clock, FileText, Bell } from 'lucide-react';
import Card, { CardHeader, CardTitle, CardBody } from '../components/ui/Card';
import Button from '../components/ui/Button';

const Dashboard = () => {
    const { user, logout } = useAuth();

    const appointments = [
        { id: 1, doctor: 'Dr. Sarah Johnson', type: 'Cardiology', date: 'Oct 24, 2024', time: '10:00 AM', status: 'Confirmed' },
        { id: 2, doctor: 'Dr. Michael Chen', type: 'Pediatrics', date: 'Nov 05, 2024', time: '2:30 PM', status: 'Pending' },
    ];

    return (
        <div className="bg-secondary-50 min-h-screen pb-12">
            <div className="bg-primary-600 text-white pb-32 pt-12">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-3xl font-bold">Dashboard</h1>
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={logout}
                            className="bg-white/10 text-white hover:bg-white/20 border-none"
                        >
                            Log Out
                        </Button>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold">
                            {user?.displayName?.charAt(0) || 'U'}
                        </div>
                        <div>
                            <p className="text-primary-100">Welcome back,</p>
                            <h2 className="text-2xl font-bold">{user?.displayName || 'User'}</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-24">
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <Card>
                        <CardBody className="flex items-center gap-4">
                            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                                <Calendar className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-secondary-500">Upcoming Appointments</p>
                                <p className="text-2xl font-bold text-secondary-900">{appointments.length}</p>
                            </div>
                        </CardBody>
                    </Card>
                    <Card>
                        <CardBody className="flex items-center gap-4">
                            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                                <FileText className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-secondary-500">Medical Records</p>
                                <p className="text-2xl font-bold text-secondary-900">12</p>
                            </div>
                        </CardBody>
                    </Card>
                    <Card>
                        <CardBody className="flex items-center gap-4">
                            <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg">
                                <Bell className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-secondary-500">Notifications</p>
                                <p className="text-2xl font-bold text-secondary-900">3</p>
                            </div>
                        </CardBody>
                    </Card>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader className="flex justify-between items-center border-b border-secondary-100">
                                <CardTitle>Upcoming Appointments</CardTitle>
                                <Button variant="ghost" size="sm">View All</Button>
                            </CardHeader>
                            <CardBody className="p-0">
                                <div className="divide-y divide-secondary-100">
                                    {appointments.map((apt) => (
                                        <div key={apt.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                            <div className="flex gap-4">
                                                <div className="h-12 w-12 bg-secondary-100 rounded-full flex items-center justify-center text-secondary-500">
                                                    <User className="h-6 w-6" />
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-secondary-900">{apt.doctor}</p>
                                                    <p className="text-sm text-secondary-500">{apt.type}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-6">
                                                <div className="text-right">
                                                    <div className="flex items-center gap-1 text-sm text-secondary-900 font-medium">
                                                        <Calendar className="h-4 w-4 text-secondary-400" /> {apt.date}
                                                    </div>
                                                    <div className="flex items-center gap-1 text-sm text-secondary-500 justify-end">
                                                        <Clock className="h-4 w-4" /> {apt.time}
                                                    </div>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${apt.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                                    }`}>
                                                    {apt.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader className="border-b border-secondary-100">
                                <CardTitle>Quick Actions</CardTitle>
                            </CardHeader>
                            <CardBody className="space-y-3">
                                <Button className="w-full justify-start" variant="outline">
                                    <Calendar className="mr-2 h-4 w-4" /> Book New Appointment
                                </Button>
                                <Button className="w-full justify-start" variant="outline">
                                    <FileText className="mr-2 h-4 w-4" /> Request Records
                                </Button>
                                <Button className="w-full justify-start" variant="outline">
                                    <User className="mr-2 h-4 w-4" /> Update Profile
                                </Button>
                            </CardBody>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
