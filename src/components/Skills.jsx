import { motion } from "framer-motion";

const Skills = () => {
    const skills = [
        { name: "Python", level: 90, category: "Programming" },
        { name: "Java", level: 80, category: "Programming" },
        { name: "C", level: 75, category: "Programming" },
        { name: "HTML & CSS", level: 95, category: "Web" },
        { name: "JavaScript", level: 85, category: "Web" },
        { name: "React.js", level: 80, category: "Web" },
        { name: "MySQL", level: 75, category: "Database" },
        { name: "TensorFlow", level: 70, category: "Tools" },
    ];

    return (
        <section id="skills" className="py-20 bg-dark/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Expertise</h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="flex justify-between items-center mb-3">
                                <div className="flex items-center gap-3">
                                    <span className="text-lg font-semibold text-slate-200 group-hover:text-primary transition-colors">
                                        {skill.name}
                                    </span>
                                    <span className="text-xs text-slate-500 uppercase tracking-widest">{skill.category}</span>
                                </div>
                                <span className="text-primary font-bold">{skill.level}%</span>
                            </div>
                            <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full shadow-[0_0_15px_rgba(14,165,233,0.5)]"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
