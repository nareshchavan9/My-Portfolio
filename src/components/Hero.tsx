'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { ArrowRight, Github, Linkedin, Sparkles } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative min-h-screen py-32 flex flex-col justify-center px-6 lg:px-24 overflow-hidden">
            {/* Decorative Glows */}
            <div className="absolute top-1/4 -left-24 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-2 text-sky-400 font-mono text-sm mb-6 bg-sky-500/5 w-fit px-4 py-1.5 rounded-full border border-sky-500/20"
                    >
                        <Sparkles size={14} /> Available for new opportunities
                    </motion.div>

                    <h2 className="text-foreground/60 text-lg mb-4 font-medium tracking-wide prose lg:prose-xl">
                        Hi, my name is
                    </h2>
                    <h1 className="text-4xl lg:text-6xl font-black mb-4 tracking-tight leading-none text-foreground">
                        {portfolioData.name}<span className="text-sky-500">.</span>
                    </h1>
                    <h3 className="text-2xl lg:text-4xl font-bold gradient-text mb-6 leading-tight">
                        {portfolioData.role}
                    </h3>
                    <p className="text-foreground/70 max-w-lg text-base lg:text-lg mb-10 leading-relaxed font-medium">
                        {portfolioData.tagline}
                    </p>

                    <div className="flex flex-wrap gap-6 items-center">
                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-10 py-4 bg-sky-500 hover:bg-sky-600 text-white font-black rounded-full flex items-center gap-3 transition-all shadow-[0_0_30px_rgba(14,165,233,0.3)] hover:shadow-[0_0_40px_rgba(14,165,233,0.5)]"
                        >
                            View Projects <ArrowRight size={20} />
                        </motion.a>

                        <div className="flex gap-6 items-center">
                            <a href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer" className="p-3 text-foreground/50 hover:text-sky-400 transition-all hover:scale-110">
                                <Github size={28} />
                            </a>
                            <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 text-foreground/50 hover:text-indigo-400 transition-all hover:scale-110">
                                <Linkedin size={28} />
                            </a>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="flex justify-center relative mt-12 lg:mt-0"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                >
                    <div className="w-80 h-80 relative animate-float">
                        <div className="absolute inset-0 bg-gradient-to-br from-sky-400 to-indigo-600 rounded-3xl rotate-6 blur-[2px] opacity-20" />
                        <div className="absolute inset-0 glass rounded-3xl p-3 overflow-hidden flex items-center justify-center text-foreground/50 font-mono text-xs leading-relaxed">
                            <div className="w-full h-full border border-card-border rounded-2xl flex flex-col p-5 gap-4 items-center justify-center text-center">
                                <div className="flex gap-2 mb-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                                </div>
                                <div>
                                    <div className="text-sky-500/80">$ whoami</div>
                                    <div className="text-foreground font-bold text-sm tracking-tight">{portfolioData.name}</div>
                                </div>
                                <div>
                                    <div className="text-sky-500/80">$ role</div>
                                    <div className="text-foreground font-bold text-sm tracking-tight">{portfolioData.role}</div>
                                </div>
                                <div className="flex flex-col items-center">
                                    <div className="text-sky-500/80">$ status</div>
                                    <div className="text-foreground animate-pulse font-bold text-sm">Coding...</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
