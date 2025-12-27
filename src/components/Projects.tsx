'use client';

import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { ExternalLink, Github, FolderOpen, ArrowUpRight } from 'lucide-react';

export default function Projects() {
    return (
        <section id="projects" className="py-24 px-6 lg:px-24">
            <div className="max-w-6xl mx-auto">
                <h2 className="section-title">Featured Projects</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {portfolioData.projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="glass p-6 md:p-8 rounded-[2rem] flex flex-col group/project relative"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                        >
                            {/* Card Glow Effect */}
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover/project:bg-primary/10 transition-all pointer-events-none" />

                            {/* Content Wrapper */}
                            <div className="relative z-10 h-full flex flex-col">
                                <div className="flex justify-between items-center mb-6">
                                    <div className="text-sky-400 p-2 bg-sky-500/10 w-fit rounded-xl group-hover/project:scale-110 transition-transform">
                                        <FolderOpen size={28} />
                                    </div>

                                    <div className="flex gap-2">
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 bg-sky-500/5 text-sky-500/60 group-hover/project:text-sky-400 group-hover/project:bg-sky-500/10 hover:!bg-sky-500/20 hover:!text-sky-300 rounded-xl transition-all relative z-20"
                                            >
                                                <Github size={18} />
                                            </a>
                                        )}

                                        {project.link && (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 bg-sky-500/5 text-sky-500/60 group-hover/project:text-sky-400 group-hover/project:bg-sky-500/10 hover:!bg-sky-500/20 hover:!text-sky-300 rounded-xl transition-all relative z-20"
                                            >
                                                <ExternalLink size={18} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <a
                                    href={project.link || project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/title block w-fit"
                                >
                                    <h3 className="text-xl font-black mb-2 text-foreground group-hover/project:text-primary group-hover/title:text-secondary transition-colors flex items-center gap-2 tracking-tight">
                                        {project.title}
                                        <ArrowUpRight
                                            className="opacity-0 group-hover/project:opacity-100 group-hover/title:opacity-100 transition-all -translate-y-0.5 text-primary group-hover/title:text-secondary"
                                            size={18}
                                        />
                                    </h3>
                                </a>

                                <p className="text-foreground/70 mb-6 leading-relaxed font-medium text-base line-clamp-2">
                                    {project.description}
                                </p>

                                <div className="mb-6 space-y-3">
                                    <h4 className="text-[10px] font-black text-foreground/50 uppercase tracking-widest flex items-center gap-2">
                                        <span className="w-6 h-px bg-primary/30" />
                                        Key Features
                                    </h4>

                                    <ul className="grid grid-cols-1 gap-2">
                                        {project.features.slice(0, 3).map((feature, fIndex) => (
                                            <li
                                                key={fIndex}
                                                className="text-xs text-foreground/80 flex items-start gap-2"
                                            >
                                                <span className="mt-1 w-1 h-1 bg-primary rounded-full" />
                                                <span className="leading-tight line-clamp-1">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.techStack.map((tech, tIndex) => (
                                        <span
                                            key={tIndex}
                                            className="text-[9px] font-black uppercase tracking-widest text-primary bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/10 transition-all hover:bg-primary/10 hover:border-primary/30"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
