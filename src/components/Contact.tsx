'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { Mail, MapPin, Send, MessageSquare, Linkedin } from 'lucide-react';

export default function Contact() {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${portfolioData.contact.email}&su=${encodeURIComponent("Portfolio Inquiry")}&body=${encodeURIComponent("Hi Naresh,\n\nI'd like to connect with you regarding...")}`;

    return (
        <section id="contact" className="py-24 px-6 lg:px-24 relative overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-500/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                    {/* Left Column: Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-6 py-2 bg-sky-500/10 text-sky-400 rounded-full border border-sky-500/20 mb-8 font-black uppercase tracking-[0.2em] text-xs">
                            <MessageSquare size={14} /> Connect With Me
                        </div>

                        <h2 className="text-4xl lg:text-5xl font-black mb-6 tracking-tighter text-foreground">
                            Let's build <span className="gradient-text">something</span> great.
                        </h2>

                        <p className="text-foreground/60 text-lg mb-12 max-w-xl font-medium leading-relaxed">
                            I'm always open to discussing new projects, creative ideas, or opportunities
                            to be part of your vision. Feel free to reach out directly via email!
                        </p>

                        <div className="flex flex-col gap-4">
                            <div className="glass p-6 rounded-2xl flex items-center gap-6 group hover:bg-sky-500/5 transition-all">
                                <div className="p-4 bg-sky-500/10 rounded-xl text-sky-500 group-hover:scale-110 transition-transform">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase text-foreground/40 tracking-widest mb-1">Direct Email</p>
                                    <p className="text-base font-bold text-foreground break-all">{portfolioData.contact.email}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <a
                                    href={portfolioData.contact.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="glass p-6 rounded-2xl flex items-center gap-6 group hover:bg-indigo-500/5 transition-all"
                                >
                                    <div className="p-4 bg-indigo-500/10 rounded-xl text-indigo-400 group-hover:scale-110 transition-transform">
                                        <Linkedin size={24} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase text-foreground/40 tracking-widest mb-1">LinkedIn</p>
                                        <p className="text-base font-bold text-foreground">Naresh Chavan</p>
                                    </div>
                                </a>

                                <div className="glass p-6 rounded-2xl flex items-center gap-6 group hover:bg-foreground/5 transition-all">
                                    <div className="p-4 bg-foreground/5 rounded-xl text-foreground/50 group-hover:scale-110 transition-transform">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase text-foreground/40 tracking-widest mb-1">Location</p>
                                        <p className="text-base font-bold text-foreground">{portfolioData.contact.location}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: CTA */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex justify-center lg:justify-end"
                    >
                        <div className="glass p-12 lg:p-16 rounded-[3rem] border border-card-border relative overflow-hidden flex flex-col items-center text-center max-w-sm">
                            <div className="w-20 h-20 bg-sky-500/10 text-sky-500 rounded-full flex items-center justify-center mb-8 animate-pulse">
                                <Mail size={40} />
                            </div>
                            <h3 className="text-2xl font-black text-foreground mb-4 italic text-balance">Ready to start a conversation?</h3>
                            <p className="text-foreground/50 mb-10 text-sm font-medium">Click the button below to reach out via Gmail instantly.</p>

                            <a
                                href={gmailUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-6 bg-sky-500 text-white font-black rounded-2xl hover:bg-sky-600 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-sky-500/20 active:scale-95"
                            >
                                Email Me on Gmail
                                <Send size={20} />
                            </a>

                            {/* Subtle Gradient Accent */}
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
