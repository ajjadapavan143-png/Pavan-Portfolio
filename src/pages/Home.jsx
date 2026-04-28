import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import { motion } from "framer-motion";

const Home = () => {
    return (
        <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Hero />
            <div className="bg-gradient-to-b from-dark via-dark/80 to-dark">
                <About />
                <Skills />
                <Projects />
                <Contact />
            </div>
        </motion.main>
    );
};

export default Home;
