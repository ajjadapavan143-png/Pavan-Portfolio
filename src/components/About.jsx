import { motion } from "framer-motion";
import { GraduationCap, Code, Briefcase } from "lucide-react";

const About = () => {
    const education = [
        {
            degree: "MCA (Master of Computer Applications)",
            institution: "Swarnandhra College of Engineering & Technology (JNTUK)",
            year: "Pursuing",
            details: "Focusing on advanced computing and software development.",
        },
        {
            degree: "B.Sc (MPCs)",
            institution: "S.V.K.P & Dr. K.S Raju Arts & Science College (AKNU)",
            year: "2021 – 2024",
            details: "CGPA: 7.19. Specialized in Mathematics, Physics, and Computer Science.",
        },
        {
            degree: "Intermediate (MPC)",
            institution: "Pragathi Junior College",
            year: "2019 – 2021",
            details: "Score: 67%. Emphasis on Mathematics, Physics, and Chemistry.",
        },
    ];

    return (
        <section id="about" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
                    <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Bio Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass p-8 rounded-3xl border border-white/10"
                    >
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <Code className="text-primary" />
                            Who I Am
                        </h3>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            I am a passionate <span className="text-white">Full Stack Developer</span> and a current MCA student. My journey in the tech world started with a curiosity for how things work, which led me to dive deep into Python, Java, and Web Development.
                        </p>
                        <p className="text-slate-400 leading-relaxed">
                            With experience from my internship at TechLogic IT Solutions, I've honed my skills in creating responsive and user-friendly web interfaces. I'm always eager to learn new technologies and contribute to meaningful projects.
                        </p>

                        <div className="mt-8 flex items-center gap-4">
                            <div className="p-4 glass rounded-2xl flex items-center gap-3">
                                <Briefcase className="text-primary" />
                                <div>
                                    <p className="font-bold text-white">Internship</p>
                                    <p className="text-xs text-slate-400 text-nowrap">TechLogic IT Solutions</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Education Timeline */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 ml-4">
                            <GraduationCap className="text-primary" />
                            Education
                        </h3>
                        {education.map((edu, index) => (
                            <div
                                key={index}
                                className="relative pl-8 before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-white/10"
                            >
                                <div className="absolute left-[-6px] top-0 w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20" />
                                <div className="glass p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-white text-lg">{edu.degree}</h4>
                                        <span className="text-xs font-semibold px-2 py-1 bg-white/5 rounded text-primary">
                                            {edu.year}
                                        </span>
                                    </div>
                                    <p className="text-slate-300 text-sm mb-2">{edu.institution}</p>
                                    <p className="text-slate-500 text-sm italic">{edu.details}</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
