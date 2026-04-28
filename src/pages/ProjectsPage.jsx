import Projects from "../components/Projects";
import { motion } from "framer-motion";

const ProjectsPage = () => {
    return (
        <motion.main
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="pt-24 min-h-screen"
        >
            <Projects />
        </motion.main>
    );
};

export default ProjectsPage;
