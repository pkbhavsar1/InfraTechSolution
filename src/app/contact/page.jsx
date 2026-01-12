"use client";

import { useState } from 'react';
// import { motion } from 'framer-motion';
import Section from '../../components/ui/Section';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        country: 'India',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMessage('');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to send message');
            }

            setStatus('success');
            setFormData({
                name: '',
                email: '',
                company: '',
                country: 'India',
                message: ''
            });
            setTimeout(() => setStatus('idle'), 5000); // Reset status after 5s
        } catch (error) {
            console.error('Error sending message:', error);
            setStatus('error');
            setErrorMessage(error.message || 'Something went wrong. Please try again later.');
        }
    };

    return (
        <>
            <div className="bg-slate-900 text-white pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        Get in Touch
                    </h1>
                    <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                        Have a project in mind? Let's build something great together.
                    </p>
                </div>
            </div>

            <Section className="bg-white dark:bg-slate-900">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info & Map */}
                    <div className="space-y-8">
                        <Card className="p-8">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Contact Information</h3>
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="bg-blue-100 dark:bg-slate-700 p-3 rounded-lg text-blue-600">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-slate-900 dark:text-white">Headquarters</h4>
                                        <p className="text-slate-600 dark:text-slate-400 mt-1">
                                            Tech Park, Hinjewadi Phase 1,<br />
                                            Pune, Maharashtra 411057, India
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="bg-blue-100 dark:bg-slate-700 p-3 rounded-lg text-blue-600">
                                        <Phone className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-slate-900 dark:text-white">Phone</h4>
                                        <p className="text-slate-600 dark:text-slate-400 mt-1">+91 20 1234 5678</p>
                                        <p className="text-slate-500 text-sm mt-1">Mon-Fri, 9am - 6pm IST</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="bg-blue-100 dark:bg-slate-700 p-3 rounded-lg text-blue-600">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-slate-900 dark:text-white">Email</h4>
                                        <p className="text-slate-600 dark:text-slate-400 mt-1">contact@infratech.com</p>
                                        <p className="text-slate-600 dark:text-slate-400">careers@infratech.com</p>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        <div className="h-[300px] rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700 relative bg-slate-100 flex items-center justify-center">
                            <p className="text-slate-500 font-medium z-10">Google Map Placeholder (Pune, India)</p>
                            {/* Actual Google Maps Embed would go here. Using iframe for demo if user wanted, but static placeholder is safer for now unless I have an API key or use public embed link which might be flaky. I'll use a static image/bg for now to keep it clean. */}
                            <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Pune_District_Map.svg/1200px-Pune_District_Map.svg.png')] bg-cover bg-center opacity-20"></div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <Card className="p-8">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Send us a Message</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="john@company.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Company Name</label>
                                <input
                                    type="text"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    placeholder="Acme Inc."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Country</label>
                                <select
                                    name="country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                >
                                    <option>India</option>
                                    <option>United Kingdom</option>
                                    <option>Australia</option>
                                    <option>United States</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="4"
                                    required
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            {status === 'success' && (
                                <div className="p-4 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg text-sm font-medium">
                                    Thank you! Your message has been sent successfully. We'll be in touch soon.
                                </div>
                            )}

                            {status === 'error' && (
                                <div className="p-4 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-sm font-medium">
                                    {errorMessage}
                                </div>
                            )}

                            <Button
                                type="submit"
                                variant="primary"
                                className="w-full"
                                disabled={status === 'loading'}
                            >
                                {status === 'loading' ? (
                                    <>
                                        Sending...
                                        <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <Send className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </Button>
                        </form>
                    </Card>
                </div>
            </Section>
        </>
    );
}
