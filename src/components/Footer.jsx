const Footer = () => {
    return (
        <footer className="py-12 border-t border-white/10 glass print:hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div>
                        <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            Pavan Durga
                        </span>
                        <p className="text-slate-500 text-sm mt-2 font-medium">
                            Building modern web solutions for the next generation.
                        </p>
                    </div>

                    <div className="flex gap-8 text-slate-400 text-sm font-medium">
                        <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                        <p>© {new Date().getFullYear()} All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
