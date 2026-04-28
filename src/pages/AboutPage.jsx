import About from "../components/About";
import Skills from "../components/Skills";
import { motion } from "framer-motion";

const AboutPage = () => {
    return (
        <motion.main
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="pt-24 min-h-screen"
        >
            <About />
            <Skills />
        </motion.main>
    );
};

export default AboutPage;
