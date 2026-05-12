import { motion } from "framer-motion";
import { Github, ExternalLink, Box } from "lucide-react";

const Projects = () => {
    const projects = [
        {
            title: "Skin Cancer Classification",
            description: "A medical AI project that classifies skin lesions into Benign or Malignant categories using Deep Learning. Helps doctors in early diagnosis support.",
            tech: ["Python", "TensorFlow", "OpenCV", "MySQL", "HTML/CSS"],
            github: "https://github.com/ajjadapavan143-png",
            demo: "#",
            image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800&auto=format&fit=crop",
        },
        {
            title: "Nail Disease Detection",
            description: "An innovative CNN-based system designed to identify various nail diseases from digital images, providing initial health screenings.",
            tech: ["Python", "CNN", "Keras", "Flask", "Tailwind"],
            github: "https://github.com/ajjadapavan143-png",
            demo: "#",
            image: "https://images.unsplash.com/photo-1510511459019-5dee99c43dbf?q=80&w=800&auto=format&fit=crop",
        },
        {
            title: "Portfolio Website",
            description: "A modern, responsive portfolio built with React and Tailwind CSS, featuring glassmorphism design and smooth scroll animations.",
            tech: ["React.js", "Tailwind CSS", "Framer Motion", "Vite"],
            github: "https://github.com/ajjadapavan143-png",
            demo: "#",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
        },
    ];

    return (
        <section id="projects" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass rounded-3xl overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-500 group"
                        >
                            {/* Image Container */}
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-60" />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-slate-400 text-sm mb-6 line-clamp-3">
                                    {project.description}
                                </p>

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/5 rounded-md text-slate-300 border border-white/5"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                {/* Buttons */}
                                <div className="flex items-center gap-4">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center gap-2 py-2 glass glass-hover text-white rounded-xl text-sm font-semibold border border-white/10"
                                    >
                                        <Github size={16} />
                                        GitHub
                                    </a>
                                    <a
                                        href={project.demo}
                                        className="p-2 bg-primary hover:bg-primary/90 text-white rounded-xl transition-all shadow-lg shadow-primary/20"
                                    >
                                        <ExternalLink size={20} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
