'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { Calendar, Award, GraduationCap, MapPin } from 'lucide-react';

export default function Education() {
    return (
        <section id="education" className="py-24 px-6 lg:px-24 bg-card-bg/5">
            <div className="max-w-4xl mx-auto">
                <h2 className="section-title text-foreground">Academic Journey</h2>

                <div className="relative mt-16">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-sky-500/50 via-indigo-500/50 to-transparent z-0" />

                    <div className="space-y-12">
                        {portfolioData.education.map((edu, index) => (
                            <motion.div
                                key={index}
                                className="relative pl-12 md:pl-24"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                {/* Timeline Node */}
                                <div className="absolute left-[-5px] md:left-[27px] top-0 w-3 h-3 rounded-full bg-background border-2 border-sky-500 z-10 shadow-[0_0_10px_rgba(14,165,233,0.5)]" />

                                <div className="glass p-8 rounded-[2rem] border-l-4 border-l-sky-500 shadow-xl group hover:bg-sky-500/[0.02] transition-colors">
                                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 text-sky-500 font-mono text-xs font-black uppercase tracking-widest mb-2">
                                                <Calendar size={14} /> {edu.period}
                                            </div>
                                            <h3 className="text-xl md:text-2xl font-black text-foreground leading-tight uppercase tracking-tight">
                                                {edu.degree}
                                            </h3>
                                            <div className="flex flex-col gap-1 mt-1">
                                                <p className="text-indigo-500 font-bold">{edu.institution}</p>
                                                <p className="text-foreground/40 text-xs font-medium flex items-center gap-1.5 uppercase tracking-wider">
                                                    <MapPin size={12} className="text-sky-500/50" />
                                                    {edu.location}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4 bg-foreground/5 p-4 rounded-2xl border border-card-border self-start md:mt-1">
                                            <div className="text-right">
                                                <p className="text-[10px] text-foreground/40 uppercase font-black tracking-widest">Result</p>
                                                <p className="text-xl font-black text-foreground whitespace-nowrap">{edu.cgpa}</p>
                                            </div>
                                            <div className="p-2 bg-sky-500/10 rounded-xl text-sky-500">
                                                <GraduationCap size={24} />
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-sm text-foreground/60 leading-relaxed font-medium border-t border-card-border pt-6">
                                        {edu.degree.includes("B.E.")
                                            ? "Focusing on core Computer Science subjects including Data Structures, Algorithms, Operating Systems, and Database Management Systems."
                                            : `Completed ${edu.degree} with a strong emphasis on Science and Mathematics, laying the foundation for engineering studies.`}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
