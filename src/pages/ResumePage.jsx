import { useEffect } from 'react';
import { Download, ArrowLeft, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';

const ResumePage = () => {
    useEffect(() => {
        // Auto trigger download dialog after a short delay for elements to render
        const timer = setTimeout(() => {
            window.print();
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    const handleDownload = () => {
        window.print();
    };

    return (
        <div className="pt-24 pb-12 min-h-screen bg-slate-900 print:bg-white print:pt-0 print:pb-0">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Print Context Actions - Hidden during actual printing */}
                <div className="flex flex-col sm:flex-row justify-between items-center mb-8 print:hidden gap-4">
                    <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                        <ArrowLeft size={20} />
                        Back to Home
                    </Link>
                    <button 
                        onClick={handleDownload}
                        className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold transition-all shadow-lg shadow-primary/20"
                    >
                        <Printer size={20} />
                        Print / Download PDF
                    </button>
                </div>

                {/* The Resume A4 Paper container */}
                <div className="bg-white text-slate-900 mx-auto rounded-lg shadow-2xl overflow-hidden print:shadow-none print:m-0 print:p-0 w-full max-w-[800px] border border-slate-200">
                    <div className="p-10 sm:p-14 md:p-16">
                        {/* Header */}
                        <div className="border-b-2 border-slate-800 pb-6 mb-6">
                            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2 uppercase tracking-wide">Ajjada Pavan Durga Dhanush</h1>
                            <div className="text-sm font-medium text-slate-700 flex flex-wrap gap-4">
                                <span>📧 ajjadapavan422@gmail.com</span>
                                <span>📱 +91 7093445029</span>
                            </div>
                        </div>

                        {/* Career Objective */}
                        <div className="mb-6">
                            <h2 className="text-lg sm:text-xl font-bold text-slate-800 border-b border-slate-300 pb-1 mb-3 uppercase tracking-wider">Career Objective</h2>
                            <p className="text-sm text-slate-700 leading-relaxed text-justify">
                                "A passionate software student seeking an entry-level position in the IT industry to apply my programming, problem-solving, and software development skills while continuously learning new technologies and contributing to organizational success."
                            </p>
                        </div>

                        {/* Education */}
                        <div className="mb-6">
                            <h2 className="text-lg sm:text-xl font-bold text-slate-800 border-b border-slate-300 pb-1 mb-3 uppercase tracking-wider">Educational Qualification</h2>
                            <ul className="space-y-4">
                                <li className="text-sm">
                                    <div className="flex justify-between font-bold">
                                        <span>Master of Computer Applications (MCA)</span>
                                        <span>Pursuing</span>
                                    </div>
                                    <div className="text-slate-700">Swarnandhra College of Engineering and Technology (JNTUK), Narasapuram</div>
                                </li>
                                <li className="text-sm">
                                    <div className="flex justify-between font-bold">
                                        <span>B.Sc. (M.P.Cs)</span>
                                        <span>2021-2024</span>
                                    </div>
                                    <div className="flex justify-between text-slate-700 mt-1">
                                        <span>S.V.K.P & Dr.K.S Raju Arts And Science College (AKNU), Penugonda</span>
                                        <span className="font-bold text-slate-900">CGPA: 7.19</span>
                                    </div>
                                </li>
                                <li className="text-sm">
                                    <div className="flex justify-between font-bold">
                                        <span>Intermediate (MPC)</span>
                                        <span>2019-2021</span>
                                    </div>
                                    <div className="flex justify-between text-slate-700 mt-1">
                                        <span>Pragathi Junior College, Tanuku</span>
                                        <span className="font-bold text-slate-900">Score: 67%</span>
                                    </div>
                                </li>
                                <li className="text-sm">
                                    <div className="flex justify-between font-bold">
                                        <span>10th Grade</span>
                                        <span>2018-2019</span>
                                    </div>
                                    <div className="flex justify-between text-slate-700 mt-1">
                                        <span>Sripadmalaya E.M High School, Konithiwada</span>
                                        <span className="font-bold text-slate-900">CGPA: 7.7</span>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        {/* Internship / EduSkills */}
                        <div className="mb-6">
                            <h2 className="text-lg sm:text-xl font-bold text-slate-800 border-b border-slate-300 pb-1 mb-3 uppercase tracking-wider">Experience / Internship</h2>
                            <p className="text-sm text-slate-700 leading-relaxed text-justify">
                                I completed a Web Development internship at <strong>TechLogic IT Solutions</strong>, where I gained practical experience in designing and developing responsive websites. During this internship, I learned how to build web pages using HTML, CSS, and JavaScript, and improved my understanding of front-end development concepts.
                            </p>
                        </div>

                        {/* Projects */}
                        <div className="mb-6">
                            <h2 className="text-lg sm:text-xl font-bold text-slate-800 border-b border-slate-300 pb-1 mb-3 uppercase tracking-wider">Projects</h2>
                            <div className="mb-3">
                                <h3 className="font-bold text-[15px] text-slate-900">Mini Project #1: Skin Cancer Classification using CNN</h3>
                                <p className="text-sm text-slate-700 mt-1.5 leading-relaxed text-justify">
                                    <strong>Description:</strong> Skin Cancer Classification is a medical AI-based project where the system takes skin lesion images (moles / spots) and classifies them into categories like Benign (non-cancer) or Malignant (cancer). This project uses Deep Learning (CNN) to automatically detect cancer patterns from images and helps doctors for early diagnosis support.
                                </p>
                                <p className="text-sm text-slate-700 mt-1.5">
                                    <strong>Technologies used:</strong> PYTHON, TensorFlow, OpenCV, MYSQL, HTML, CSS
                                </p>
                            </div>
                        </div>

                        {/* Personal Profile */}
                        <div className="mb-6">
                            <h2 className="text-lg sm:text-xl font-bold text-slate-800 border-b border-slate-300 pb-1 mb-3 uppercase tracking-wider">Personal Profile</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm text-slate-700">
                                <div><strong className="text-slate-900">Date of Birth:</strong> 22-10-2003</div>
                                <div><strong className="text-slate-900">Gender:</strong> Male</div>
                                <div><strong className="text-slate-900">Father's Name:</strong> A Govindu</div>
                                <div><strong className="text-slate-900">Mother's Name:</strong> A Manga Devi</div>
                                <div><strong className="text-slate-900">Nationality:</strong> Indian</div>
                            </div>
                        </div>

                        {/* Hobbies */}
                        <div className="mb-6">
                            <h2 className="text-lg sm:text-xl font-bold text-slate-800 border-b border-slate-300 pb-1 mb-3 uppercase tracking-wider">Hobbies</h2>
                            <ul className="list-disc list-inside text-sm text-slate-700 ml-1">
                                <li>Travelling</li>
                                <li>Reading Books</li>
                            </ul>
                        </div>

                        {/* Declaration */}
                        <div className="mb-8 mt-8">
                            <h2 className="text-lg sm:text-xl font-bold text-slate-800 border-b border-slate-300 pb-1 mb-3 uppercase tracking-wider">Declaration</h2>
                            <p className="text-sm text-slate-700">
                                I hereby certify that all the above information is true to the best of my knowledge.
                            </p>
                        </div>
                        
                        <div className="flex justify-between items-end mt-12 text-sm text-slate-800">
                            <div>
                                <div><strong className="text-slate-900">Place:</strong> Penugonda</div>
                                <div><strong className="text-slate-900">Date:</strong> </div>
                            </div>
                            <div className="text-right">
                                <div className="mb-8"></div>
                                <div className="font-bold text-slate-900">(Ajjada Pavan Durga Dhanush)</div>
                                <div className="text-xs text-slate-500 mt-1">Signature</div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumePage;
