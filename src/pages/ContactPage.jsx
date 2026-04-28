import Contact from "../components/Contact";
import { motion } from "framer-motion";

const ContactPage = () => {
    return (
        <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pt-24 min-h-screen"
        >
            <Contact />
        </motion.main>
    );
};

export default ContactPage;
