'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { User, Code2, Cpu, Database } from 'lucide-react';

export default function About() {
    const highlights = [
        { icon: <Code2 size={20} />, label: "Full Stack" },
        { icon: <Cpu size={20} />, label: "Machine Learning" },
        { icon: <Database size={20} />, label: "Architecture" },
    ];

    return (
        <section id="about" className="py-24 px-6 lg:px-24">
            <div className="max-w-6xl mx-auto">
                <h2 className="section-title">About Me</h2>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
                    <motion.div
                        className="lg:col-span-3 space-y-8"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="text-xl text-foreground/80 leading-relaxed font-medium space-y-6">
                            <p className="first-letter:text-5xl first-letter:font-black first-letter:text-sky-500 first-letter:mr-3 first-letter:float-left">
                                {portfolioData.about}
                            </p>
                            <p>
                                I'm currently pursuing my B.E. in Computer Science & Engineering, where I maintain
                                a focus on both theoretical knowledge and practical implementation. My goal is
                                to contribute to innovative projects that leverage the power of web technologies
                                and intelligent systems.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
                            {highlights.map((item, i) => (
                                <div key={i} className="glass p-6 rounded-2xl flex flex-col gap-3 hover:bg-sky-500/5 transition-all group">
                                    <div className="text-sky-400 p-2 bg-sky-500/10 w-fit rounded-xl group-hover:scale-110 transition-transform">
                                        {item.icon}
                                    </div>
                                    <span className="text-xs font-black uppercase tracking-widest text-foreground/40">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="lg:col-span-2 relative aspect-square"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-sky-500 to-indigo-600 rounded-[3rem] rotate-3 blur-2xl opacity-10" />
                        <div className="relative z-10 w-full h-full glass rounded-[3rem] overflow-hidden group">
                            <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-all duration-700" />
                            <div className="w-full h-full flex items-center justify-center bg-card-bg/30">
                                <User size={120} className="text-foreground/20 group-hover:text-sky-400 transition-colors duration-500" />
                            </div>

                            {/* Floating Badge */}
                            <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-[2rem] border-white/10 backdrop-blur-2xl">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-sky-500 rounded-2xl flex items-center justify-center font-black text-white">
                                        {portfolioData.education[0].cgpa.split(' ')[0]}
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase text-foreground/40 tracking-widest">Active CGPA</p>
                                        <p className="text-sm font-bold text-foreground">Academic Excellence</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
