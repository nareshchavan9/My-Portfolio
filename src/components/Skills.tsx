'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { Terminal } from 'lucide-react';

export default function Skills() {
    return (
        <section id="skills" className="py-24 px-6 lg:px-24">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center gap-4 mb-12">
                    <h2 className="section-title mb-0">Tech Stack</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {portfolioData.skills.map((skillGroup, index) => (
                        <motion.div
                            key={index}
                            className="glass p-6 md:p-8 rounded-[2rem] relative group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-3 bg-sky-500/10 rounded-2xl text-sky-400 group-hover:rotate-12 transition-transform">
                                    <Terminal size={24} />
                                </div>
                                <h3 className="text-xl font-black text-foreground uppercase tracking-tighter">{skillGroup.category}</h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {skillGroup.items.map((skill, sIndex) => (
                                    <span key={sIndex} className="skill-tag">
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            {/* Decorative Corner */}
                            <div className="absolute top-4 right-4 text-foreground opacity-10 font-black text-4xl select-none group-hover:text-sky-500/20 transition-colors">
                                0{index + 1}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
