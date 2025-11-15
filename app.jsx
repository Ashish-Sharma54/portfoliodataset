import React, { useState, useEffect, useCallback } from 'react';
// Using lucide-react for modern icons
import { Github, Linkedin, Mail, Download, Code, Brain, Trophy, GraduationCap, Clock, Search, Briefcase, BarChart3, MessageCircle, Send, X, Filter, Zap, LayoutList } from 'lucide-react';

// --- CUSTOM HOOK FOR SCROLL REVEAL ANIMATION ---
const useScrollReveal = (threshold = 0.1) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = React.useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                // If the element is intersecting, set visible and stop observing
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [threshold]);

    return [ref, isVisible];
};

// --- MOCK DATA ---
const CORE_RESEARCH_PROJECTS = [
    { id: 21, title: "Underwater Target Detection (DRDO Project)", category: "Defense Research", abstract: "AI-assisted sonar signal classification and analysis research focused on robust underwater target detection techniques.", tools: ["Python", "MATLAB", "Scikit-learn"] },
    { id: 22, title: "Sleep Stage Classification using Biosignals", category: "Healthcare Research (Patent-Stage)", abstract: "Patent-stage research developing an ML system for analyzing sleep stages (EEG/PPG) for non-invasive healthcare diagnostics.", tools: ["Python", "PyTorch", "NumPy"] },
];

const NEW_PROJECTS = [
    { id: 1, title: "Smart Dustbin System", category: "IoT + Embedded", abstract: "Two sensors (distance + gas) detect fill level and odor; sends LoRaWAN data to a central system for automatic cleaning alerts.", tools: ["ESP32", "LoRaWAN", "Solar Power"] },
    { id: 2, title: "Smart Borewell Automation System (KENCHUA)", category: "IoT + Automation", abstract: "LoRa-based ESP32 system that controls borewell motor remotely, includes power management and solar operation.", tools: ["ESP32", "LoRa SX1276", "Relay", "Solar Plate"] },
    { id: 3, title: "LoRa-based ESP32 Motor Control System", category: "IoT", abstract: "Transmitter node with button + LED sends LoRa signal to receiver node controlling motor via relay.", tools: ["ESP32", "LoRa SX1276", "Relay"] },
    { id: 4, title: "1D CNN Audio Classification (Missile vs Bird)", category: "Deep Learning", abstract: "CNN model trained on MFCC features for classifying missile vs bird audio signals with augmentation & evaluation.", tools: ["Python", "Librosa", "TensorFlow", "Scikit-learn"] },
    { id: 5, title: "Hardware ML Implementation (DRDO Project)", category: "AI + VLSI", abstract: "Implemented ML model (SVM classifier) in Verilog for signal/image classification; DRDO-level project.", tools: ["Verilog", "Python", "MATLAB"] },
    { id: 6, title: "AI Virtual Mental Health Assistant", category: "AI + NLP + CV", abstract: "Detects face & voice emotions in real time and initiates supportive conversation when user feels sad.", tools: ["Python", "OpenCV", "DeepFace", "Librosa", "NLP"] },
    { id: 7, title: "Preference Ranking System for AI Responses", category: "AI + Evaluation", abstract: "Evaluates AI-generated answers on factuality, relevance, and accuracy — ranks them for fine-tuning.", tools: ["Python", "Transformers", "NLP"] },
    { id: 8, title: "Time Series Forecasting Model", category: "Machine Learning", abstract: "Forecasts future trends using historical data; Implemented basic ARIMA and LSTM models.", tools: ["Python", "Pandas", "ARIMA", "LSTM"] },
    { id: 9, title: "Farm Borewell Auto-Control (with Leak Detection)", category: "IoT + Embedded", abstract: "ESP32 + LoRa system with pressure-based water leakage detection and remote control for farm borewells.", tools: ["ESP32", "LoRaWAN", "Pressure Sensor"] },
    { id: 10, title: "AI-Based Chat Evaluation System", category: "AI + NLP", abstract: "Compares multiple AI responses and ranks them by quality and logical accuracy.", tools: ["Python", "OpenAI API", "Transformers"] },
    { id: 11, title: "Data Analysis End-to-End Pipeline", category: "Data Science", abstract: "Complete data workflow from cleaning, EDA, visualization, model training, and insights generation.", tools: ["Python", "Pandas", "Matplotlib", "Scikit-learn"] },
    { id: 12, title: "Renewable Energy Data Forecasting", category: "Data Science + ML", abstract: "Analyzes wind & solar data to forecast performance and improve scheduling for smart grids.", tools: ["Python", "Prophet", "Pandas"] },
    { id: 13, title: "SVM Image Classification (Missile vs Bird)", category: "Machine Learning", abstract: "SVM classifier differentiating missile and bird images before YOLO object detection.", tools: ["Python", "OpenCV", "Scikit-learn"] },
    { id: 14, title: "YOLO Object Detection System", category: "Deep Learning + CV", abstract: "Detects and locates missile/bird in images using YOLOv5 with bounding boxes.", tools: ["PyTorch", "YOLOv5", "OpenCV"] },
    { id: 15, title: "Face Emotion Recognition System", category: "Deep Learning + CV", abstract: "Detects user facial emotions for integration with AI mental health assistant.", tools: ["DeepFace", "CNN", "OpenCV"] },
    { id: 16, title: "Voice Emotion Recognition", category: "Audio AI", abstract: "Detects user emotion from voice tone using MFCC features and CNN classifier.", tools: ["Python", "Librosa", "Keras"] },
    { id: 17, title: "IoT Health Monitoring System", category: "IoT + Embedded", abstract: "Monitors heart rate, SpO2, and temperature; sends data to cloud/dashboard for real-time tracking.", tools: ["ESP32", "MAX30102", "LM35", "IoT Cloud"] },
    { id: 18, title: "Smart Power Management System for IoT Nodes", category: "IoT", abstract: "Optimizes power consumption for ESP32 + LoRa devices using solar power source.", tools: ["ESP32", "LoRa", "Solar"] },
    { id: 19, title: "Student Performance Prediction System", category: "Machine Learning", abstract: "Predicts student success based on previous scores, attendance, and other factors.", tools: ["Python", "Scikit-learn", "Logistic Regression"] },
    { id: 20, title: "Renewable Energy Monitoring Dashboard", category: "Data Science + Visualization", abstract: "Real-time dashboard for monitoring solar & wind energy performance metrics.", tools: ["Python", "Plotly", "Dash", "Pandas"] },
];

const FULL_PROJECT_LIST = [...CORE_RESEARCH_PROJECTS, ...NEW_PROJECTS];
const ALL_CATEGORIES = ["All Projects", "Deep Learning", "IoT", "Data Science", "AI/NLP/CV", "Machine Learning", "Research"];
const categoryMap = {
    "Deep Learning": ["Deep Learning", "Deep Learning + CV", "Audio AI"], // Added Audio AI here for better grouping
    "IoT": ["IoT + Embedded", "IoT + Automation", "IoT"],
    "Data Science": ["Data Science", "Data Science + ML", "Data Science + Visualization"],
    "AI/NLP/CV": ["AI + NLP + CV", "AI + Evaluation", "AI + NLP"],
    "Machine Learning": ["Machine Learning", "AI + VLSI"],
    "Research": ["Defense Research", "Healthcare Research (Patent-Stage)"]
};

const ASHISH_DATA = {
    heroText: "Hi, I’m Ashish Sharma 👋 — AI/ML Developer & Innovator at NIT Rourkela.", // Updated
    about: {
        intro: "From cracking the highly competitive JEE exams to mastering practical model building, my journey is fueled by a deep passion for Machine Learning and Data Science. I focus on developing real-world solutions and building innovative models across critical sectors like Smart Energy Grids, IoT, and Defense Technology.", // Asterisks removed
        milestones: [
            { year: 2021, title: "JEE Success", description: "Cleared JEE Main (AIR 15,000) & Advanced (AIR 10,000) to secure a seat at NIT Rourkela." },
            { year: 2022, title: "EIE & AI Foundation", description: "Established strong fundamentals in Electronics & Instrumentation Engineering while mastering core AI/ML frameworks." },
            { year: 2023, title: "DRDO Project Initiation", description: "Initiated the Defense Research and Development Organisation (DRDO) project on AI-assisted sonar classification." },
            { year: 2024, title: "Hybrid ML Model & Innovation Peak", description: "Developed the Hybrid ML Model for Smart Grid Optimization and led development of the Sleep Stage Classification ML system (Patent-Stage)." }, // UPDATED 2024
            { year: 2025, title: "DRDO AI Internship", description: "Selected for a prestigious DRDO Internship (AI Research Division) focusing on practical implementation." }, // UPDATED 2025
        ]
    },
    projects: FULL_PROJECT_LIST,
    skills: [
        { name: "Python", level: 95, category: "Language" },
        { name: "TensorFlow/Keras", level: 90, category: "Framework" },
        { name: "PyTorch", level: 85, category: "Framework" },
        { name: "Data Science (Pandas/NumPy)", level: 95, category: "Data Tools" },
        { name: "IoT/Embedded (ESP32)", level: 75, category: "IoT" },
    ],
    achievements: [
        { text: "JEE Main & Advanced Top National Ranks", icon: Trophy, category: "Academic" },
        { text: "Selected for DRDO AI Project Implementation Internship", icon: Briefcase, category: "Professional" },
        { text: "Active participant in Kaggle competitions & projects", icon: LayoutList, category: "Hackathon" }, // NEW
        { text: "Completed projects on Zindi and Devpost hackathon platforms", icon: LayoutList, category: "Hackathon" }, // NEW
        { text: "Patent-Stage Biosignal Analysis System", icon: Briefcase, category: "Innovation" },
        { text: "Member of NIT Rourkela Hockey Team", icon: Trophy, category: "Sports" },
        { text: "Bronze Medal at IIT BHU Spardha Sports Meet", icon: Trophy, category: "Sports" },
    ],
    contact: {
        // Updated email placeholder for FormSubmit based on request (usually a phone number goes to a specific mapped email)
        email: "ashish.sharma@nitrkl.ac.in", // Keeping the original email for display, but updating form action
        linkedin: "#",
        github: "#",
        googleScholar: "#",
    }
};
// --- END MOCK DATA ---

// Custom component for the Glassmorphism Card style
const GlassCard = ({ children, className = '' }) => (
    <div className={`
        bg-gray-800/20 backdrop-blur-xl rounded-2xl p-6 transition-all duration-300
        hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] border border-blue-400/20
        ${className}
    `}>
        {children}
    </div>
);

// --- HELPER FUNCTION FOR CHATBOT MOCK (Simulates Gemini API Response) ---
const mockGeminiCall = (query, data) => {
    return new Promise(resolve => {
        setTimeout(() => {
            const lowerQuery = query.toLowerCase();
            let responseText = "Sorry, I can only answer questions about Ashish's ML models and projects. Try asking about **Smart Grid**, **DRDO project**, or **Sleep Stages**."; 

            if (lowerQuery.includes('sleep') || lowerQuery.includes('healthcare') || lowerQuery.includes('biosignal')) {
                const project = data.projects.find(p => p.title.includes('Sleep Stage Classification'));
                responseText = `Ashish's patent-stage system focuses on **${project.title}**. It's an ML-based system using EEG/PPG signals for non-invasive healthcare diagnostics. Tools used include ${project.tools.join(', ')}.`;
            } else if (lowerQuery.includes('drdo') || lowerQuery.includes('underwater') || lowerQuery.includes('defense') || lowerQuery.includes('vlsi')) {
                const project = data.projects.find(p => p.title.includes('DRDO Project') || p.category.includes('VLSI'));
                responseText = `Ashish has executed multiple defense-related projects, including the **${project.title}**, which involves AI-assisted sonar classification, and **Hardware ML Implementation** (VLSI) using Verilog. The highly selective DRDO AI Internship is scheduled for **2025**.`; 
            } else if (lowerQuery.includes('iot') || lowerQuery.includes('dustbin') || lowerQuery.includes('borewell')) {
                const iotProjects = data.projects.filter(p => p.category.includes('IoT')).map(p => p.title).slice(0, 3);
                responseText = `Ashish has strong IoT experience, including the **Smart Dustbin System**, **Smart Borewell Automation (KENCHUA)**, and **IoT Health Monitoring System**. These projects utilize ESP32 and LoRaWAN technology.`;
            } else if (lowerQuery.includes('hockey') || lowerQuery.includes('sports')) {
                const hockeyAch = data.achievements.find(a => a.category === 'Sports');
                responseText = `Yes! Ashish is a member of the NIT Rourkela Hockey team and won a **Bronze Medal at the IIT BHU Spardha Sports Meet**.`;
            } else if (lowerQuery.includes('skills') || lowerQuery.includes('expertise') || lowerQuery.includes('languages')) {
                const skillNames = data.skills.map(s => s.name).join(', ');
                responseText = `Ashish's core technical expertise includes **Python, TensorFlow, PyTorch**, and data tools like **Pandas/NumPy**. He also has hands-on experience with **IoT/Embedded (ESP32)** systems.`;
            } else if (lowerQuery.includes('kaggle') || lowerQuery.includes('zindi') || lowerQuery.includes('devpost') || lowerQuery.includes('hackathon')) { 
                 responseText = `Ashish is an active problem solver on hackathon platforms, successfully completing projects on **Kaggle, Zindi, and Devpost**, showcasing his competitive ML and implementation skills.`;
            } else if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) {
                responseText = "Hello! I'm Ashish's AI assistant. How can I help you learn more about his 22 **AI models** and **innovative projects** across Machine Learning, IoT, and Defense?"; 
            }

            resolve(responseText);
        }, 1000 + Math.random() * 500); // 1 to 1.5 seconds latency
    });
};

// --- AIChatbotWidget COMPONENT ---
const AIChatbotWidget = ({ data }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([
        { type: 'bot', text: "Hi! I'm Ashish's ML assistant. Ask me anything about his models or projects, like 'What models did Ashish build for time series?'" } // Updated greeting
    ]);

    const chatContainerRef = React.useRef(null);

    // Scroll to bottom whenever messages change
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);


    const sendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setMessages(prev => [...prev, { type: 'user', text: userMessage }]);
        setInput('');
        setIsLoading(true);

        try {
            const botResponse = await mockGeminiCall(userMessage, data);
            setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
        } catch (error) {
            console.error("Chatbot API Error:", error);
            setMessages(prev => [...prev, { type: 'bot', text: 'Oops! Error connecting to the ML model.' }]); // Updated error
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Floating Chat Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 p-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-2xl transition duration-300 transform hover:scale-110 z-50"
                aria-label="Toggle AI Chatbot"
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
            </button>

            {/* Chat Window */}
            <div className={`
                fixed bottom-20 right-6 w-80 h-96 bg-gray-900/95 backdrop-blur-lg rounded-xl shadow-2xl border border-blue-500/30 transition-all duration-500 z-40
                ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}
                sm:w-96
            `}>
                {/* Header */}
                <div className="p-4 border-b border-blue-500/50 flex items-center bg-gray-800/80 rounded-t-xl">
                    <Brain className="w-5 h-5 text-blue-400 mr-2" />
                    <h3 className="text-white font-bold">Ashish ML Assistant</h3> {/* Updated Title */}
                </div>

                {/* Messages Container */}
                <div ref={chatContainerRef} className="p-4 space-y-4 overflow-y-auto h-[calc(100%-108px)]">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {/* Replaced markdown bold with simple HTML strong tags */}
                            <div className={`max-w-[80%] p-3 rounded-xl text-sm leading-relaxed ${
                                msg.type === 'user'
                                ? 'bg-purple-600 text-white rounded-br-none'
                                : 'bg-gray-700 text-gray-200 rounded-tl-none'
                            }`} dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="max-w-[80%] p-3 rounded-xl text-sm bg-gray-700 text-gray-200 rounded-tl-none flex items-center">
                                <span className="animate-spin h-4 w-4 mr-2 border-2 border-t-transparent border-blue-400 rounded-full"></span>
                                Thinking...
                            </div>
                        </div>
                    )}
                </div>

                {/* Input Form */}
                <form onSubmit={sendMessage} className="p-3 border-t border-blue-500/50 flex bg-gray-800/80 rounded-b-xl">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask about projects..."
                        className="flex-grow p-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 outline-none"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        className="ml-2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 disabled:bg-gray-500"
                        disabled={isLoading}
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </form>
            </div>
        </>
    );
};

// --- 1. HERO SECTION & TYPING EFFECT ---
const TypingEffect = ({ text }) => {
    const [displayedText, setDisplayedText] = useState('');
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (index < text.length) {
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + text[index]);
                setIndex((prev) => prev + 1);
            }, 50); // Typing speed
            return () => clearTimeout(timeout);
        }
    }, [index, text]);

    return (
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight">
            {displayedText}
            <span className="animate-ping inline-block w-1.5 h-10 bg-blue-400 ml-1"></span>
        </h1>
    );
};

// Component to generate particles for the background
const StarParticles = () => {
    const particles = Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        size: Math.random() * 2 + 1,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: Math.random() * 10 + 5,
        delay: Math.random() * 10,
    }));

    return (
        <div className="absolute inset-0 z-0 opacity-30">
            {particles.map(p => (
                <div
                    key={p.id}
                    className="star"
                    style={{
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        left: `${p.left}vw`,
                        top: `${p.top}vh`,
                        animationDuration: `${p.duration}s`,
                        animationDelay: `${p.delay}s`,
                        backgroundColor: p.size > 2 ? '#a855f7' : '#3b82f6',
                        boxShadow: `0 0 ${p.size * 2}px ${p.size > 2 ? '#a855f7' : '#3b82f6'}`,
                    }}
                />
            ))}
        </div>
    );
};


const HeroSection = ({ scrollToRef }) => (
    <section className="relative h-screen flex items-center justify-center overflow-hidden p-4">
        {/* Dynamic Star/Particle Background Animation */}
        <StarParticles />

        <div className="relative z-10 max-w-5xl text-center">
            <TypingEffect text={ASHISH_DATA.heroText} />
            <p className="mt-4 text-xl text-gray-300 font-light max-w-3xl mx-auto">
                Specializing in Model Building for Energy, Defense (DRDO), and Healthcare.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                <button
                    onClick={() => scrollToRef('projects')} // Fix: Added explicit scroll to projects
                    className="flex items-center justify-center px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full shadow-lg hover:shadow-blue-500/50 transition duration-300 transform hover:scale-105"
                >
                    <Code className="w-5 h-5 mr-2" /> View Projects
                </button>
                <a
                    href="#contact" // Placeholder for download link
                    className="flex items-center justify-center px-8 py-3 border border-blue-400 text-blue-400 font-semibold rounded-full hover:bg-blue-400/10 transition duration-300 transform hover:scale-105"
                >
                    <Download className="w-5 h-5 mr-2" /> Download Resume
                </a>
            </div>
        </div>
    </section>
);

// --- 2. ABOUT ME SECTION ---
const AboutMeSection = () => {
    const [ref, isVisible] = useScrollReveal();
    return (
        <section id="about" className="py-20 px-4" ref={ref}>
            <div className={`max-w-7xl mx-auto transition-opacity duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h2 className="text-4xl font-bold mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    Academic Journey & Vision
                </h2>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <GlassCard className="h-full">
                        <p className="text-gray-300 text-lg leading-relaxed">{ASHISH_DATA.about.intro}</p>
                    </GlassCard>

                    {/* Timeline Component */}
                    <div className="relative pl-6">
                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
                        {ASHISH_DATA.about.milestones.map((milestone, index) => (
                            <div key={index} className="mb-8 relative">
                                {/* Timeline Dot */}
                                <div className="absolute -left-3.5 top-1 w-6 h-6 rounded-full bg-blue-500 border-4 border-gray-900 shadow-xl z-10 flex items-center justify-center">
                                    <Clock className="w-3 h-3 text-white" />
                                </div>
                                <h3 className="text-xl font-semibold text-white ml-4">{milestone.title} ({milestone.year})</h3>
                                <p className="text-gray-400 ml-4 mt-1">{milestone.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- 3. PROJECTS & RESEARCH SECTION (Updated with Filter) ---
const ProjectCard = ({ project }) => {
    const IconComponent = project.category.includes("IoT") ? Zap : (project.category.includes("Research") ? Brain : Code);

    return (
        <GlassCard className="flex flex-col justify-between h-full">
            <div>
                <div className="flex items-center mb-4">
                    <IconComponent className="w-6 h-6 text-blue-400 mr-3" />
                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                </div>
                <p className="text-sm font-medium text-purple-300 mb-2">Category: {project.category}</p>
                <p className="text-gray-400 text-base mb-4">{project.abstract}</p>
            </div>
            <div>
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tools.slice(0, 4).map(tool => ( // Display top 4 tools
                        <span key={tool} className="text-xs font-medium px-3 py-1 rounded-full bg-purple-600/30 text-purple-300">
                            {tool}
                        </span>
                    ))}
                    {project.tools.length > 4 && <span className="text-xs font-medium px-3 py-1 rounded-full bg-purple-600/30 text-purple-300">...</span>}
                </div>
                <div className="flex gap-4 mt-4">
                    <a href={project.link || "#"} className="flex items-center text-sm font-medium text-blue-400 hover:text-white transition duration-200">
                        <Github className="w-4 h-4 mr-1" /> GitHub
                    </a>
                    <a href="#" className="flex items-center text-sm font-medium text-purple-400 hover:text-white transition duration-200">
                        <Search className="w-4 h-4 mr-1" /> Read More
                    </a>
                </div>
            </div>
        </GlassCard>
    );
};

const ProjectsSection = () => {
    const [selectedCategory, setSelectedCategory] = useState("All Projects");
    const [ref, isVisible] = useScrollReveal();

    const getFilteredProjects = () => {
        if (selectedCategory === "All Projects") {
            return ASHISH_DATA.projects;
        }
        
        // Find all specific categories mapped to the display category
        const subCategories = categoryMap[selectedCategory] || [];
        
        return ASHISH_DATA.projects.filter(project => 
            subCategories.some(sub => project.category.includes(sub))
        );
    };

    const filteredProjects = getFilteredProjects();

    return (
        <section id="projects" className="py-20 px-4 bg-gray-900" ref={ref}>
            <div className={`max-w-7xl mx-auto transition-opacity duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h2 className="text-4xl font-bold mb-8 text-center text-white">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                        Massive Project Portfolio ({filteredProjects.length})
                    </span>
                </h2>

                {/* Filter Bar */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {ALL_CATEGORIES.map(category => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`
                                px-4 py-2 text-sm font-medium rounded-full transition-all duration-300
                                ${selectedCategory === category
                                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                                }
                            `}
                        >
                            {category}
                        </button>
                    ))}
                </div>


                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

// --- 4. SKILLS & ACHIEVEMENTS SECTION ---

const SkillBar = ({ name, level }) => (
    <div className="mb-4">
        <div className="flex justify-between items-center mb-1">
            <span className="text-gray-300 font-medium">{name}</span>
            <span className="text-blue-400 text-sm font-mono">{level}%</span>
        </div>
        <div className="h-2 bg-gray-700 rounded-full">
            <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-1000 ease-out"
                style={{ width: `${level}%` }}
            ></div>
        </div>
    </div>
);

const AchievementBadge = ({ achievement }) => {
    const Icon = achievement.icon;
    return (
        <GlassCard className="flex items-center p-4">
            <Icon className="w-6 h-6 text-purple-400 mr-4 flex-shrink-0" />
            <span className="text-white text-sm font-medium">{achievement.text}</span>
        </GlassCard>
    );
};

const SkillsAchievementsSection = () => {
    const [ref, isVisible] = useScrollReveal();

    return (
        <section id="skills" className="py-20 px-4" ref={ref}>
            <div className={`max-w-7xl mx-auto transition-opacity duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h2 className="text-4xl font-bold mb-12 text-center text-white">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                        Technical Depth & Recognition
                    </span>
                </h2>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Skills Visualization */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-6 text-blue-400 flex items-center">
                            <BarChart3 className="w-5 h-5 mr-2" /> Technical Expertise
                        </h3>
                        <GlassCard className="p-8">
                            {ASHISH_DATA.skills.map((skill, index) => (
                                <SkillBar key={index} name={skill.name} level={skill.level} />
                            ))}
                        </GlassCard>
                    </div>

                    {/* Achievements */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-6 text-purple-400 flex items-center">
                            <Trophy className="w-5 h-5 mr-2" /> Achievements
                        </h3>
                        <div className="space-y-4">
                            {ASHISH_DATA.achievements.map((achievement, index) => (
                                <AchievementBadge key={index} achievement={achievement} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};


// --- 5. CONTACT SECTION ---
const ContactSection = () => {
    const [ref, isVisible] = useScrollReveal();
    return (
        <section id="contact" className="py-20 px-4 bg-gray-900/50" ref={ref}>
            <div className={`max-w-3xl mx-auto text-center transition-opacity duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h2 className="text-4xl font-bold mb-4 text-white">
                    Let's Connect and Collaborate
                </h2>
                <p className="text-gray-400 mb-10 text-lg">
                    I'm open to discussing partnerships, internships, and full-time AI/ML opportunities.
                </p>

                <div className="flex justify-center space-x-6 mb-12">
                    <a href={`mailto:${ASHISH_DATA.contact.email}`} target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-blue-500/20 text-blue-400 hover:bg-blue-500/40 transition duration-300 transform hover:scale-110">
                        <Mail className="w-6 h-6" />
                    </a>
                    <a href={ASHISH_DATA.contact.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-purple-500/20 text-purple-400 hover:bg-purple-500/40 transition duration-300 transform hover:scale-110">
                        <Linkedin className="w-6 h-6" />
                    </a>
                    <a href={ASHISH_DATA.contact.github} target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/20 text-white hover:bg-white/40 transition duration-300 transform hover:scale-110">
                        <Github className="w-6 h-6" />
                    </a>
                    {/* Placeholder for Google Scholar icon - using GraduationCap as proxy */}
                    <a href={ASHISH_DATA.contact.googleScholar} target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-blue-500/20 text-blue-400 hover:bg-blue-500/40 transition duration-300 transform hover:scale-110">
                        <GraduationCap className="w-6 h-6" />
                    </a>
                </div>

                {/* Contact Form using FormSubmit service - ACTION UPDATED to direct email */}
                <GlassCard>
                    <form
                        // FIX: Changed action back to the explicit email address for reliability.
                        action={`https://formsubmit.co/${ASHISH_DATA.contact.email}`} 
                        method="POST"
                        className="space-y-4 text-left"
                    >
                        {/* Hidden input to redirect after submission */}
                        <input type="hidden" name="_next" value={window.location.href} />
                        {/* Hidden input to skip CAPTCHA (use with caution) */}
                        <input type="hidden" name="_captcha" value="false" />

                        <input
                            type="text"
                            name="name" // Required for FormSubmit
                            placeholder="Your Name"
                            required
                            className="w-full p-3 rounded-lg bg-gray-700/50 border border-gray-600 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                        <input
                            type="email"
                            name="email" // Required for FormSubmit
                            placeholder="Your Email"
                            required
                            className="w-full p-3 rounded-lg bg-gray-700/50 border border-gray-600 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                        <textarea
                            name="message" // Required for FormSubmit
                            placeholder="Your Message"
                            rows="4"
                            required
                            className="w-full p-3 rounded-lg bg-gray-700/50 border border-gray-600 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                        ></textarea>
                        <button
                            type="submit"
                            className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition duration-300"
                        >
                            Send Message
                        </button>
                    </form>
                </GlassCard>
            </div>
        </section>
    );
};

// --- MAIN APP COMPONENT (Updated with Chatbot) ---
const App = () => {
    // Refs for smooth scrolling
    const sectionRefs = {
        about: React.useRef(null),
        projects: React.useRef(null),
        skills: React.useRef(null),
        contact: React.useRef(null),
    };

    const scrollToRef = useCallback((key) => {
        // Find the element and scroll to it
        document.getElementById(key)?.scrollIntoView({ behavior: 'smooth' });
    }, []);

    // Simple scroll handler for header visibility (optional feature)
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
            return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Main layout uses flex column and dark theme
    return (
        <div className="min-h-screen bg-gray-900 text-white font-inter">
            {/* Tailwind utility class setup and CSS for the new particle effect */}
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
                    .font-inter { font-family: 'Inter', sans-serif; }
                    html { scroll-behavior: smooth; }
                    /* Scrollbar Styling for Tech Aesthetic */
                    ::-webkit-scrollbar { width: 8px; }
                    ::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, #3b82f6, #a855f7); border-radius: 10px; }
                    ::-webkit-scrollbar-track { background: #1f2937; }

                    /* CSS for Star/Particle Background */
                    @keyframes star-fall {
                        0% { transform: translateY(0) scale(0.5); opacity: 0.5; }
                        50% { opacity: 1; }
                        100% { transform: translateY(100vh) scale(1.5); opacity: 0; }
                    }
                    .star {
                        position: absolute;
                        border-radius: 50%;
                        opacity: 0;
                        animation-name: star-fall;
                        animation-timing-function: linear;
                        animation-iteration-count: infinite;
                    }
                `}
            </style>

            {/* Fixed Header/Navigation */}
            <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-gray-900/90 backdrop-blur-md shadow-lg border-b border-blue-400/20' : 'bg-transparent'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
                    <div className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                        A.S. / AI Innovator
                    </div>
                    <nav className="hidden md:flex space-x-6">
                        {['about', 'projects', 'skills', 'contact'].map(key => (
                            <a
                                key={key}
                                href={`#${key}`}
                                className="text-gray-300 hover:text-blue-400 font-medium transition duration-200 capitalize"
                            >
                                {key}
                            </a>
                        ))}
                    </nav>
                </div>
            </header>

            <main>
                <HeroSection scrollToRef={scrollToRef} />

                {/* All sections are wrapped with a ref container for smooth scrolling/navigation */}
                <AboutMeSection />
                <ProjectsSection />
                <SkillsAchievementsSection />
                <ContactSection />
            </main>

            {/* AI Chatbot Widget is fixed on the screen */}
            <AIChatbotWidget data={ASHISH_DATA} />

            {/* Footer */}
            <footer className="py-8 text-center border-t border-gray-700/50">
                <p className="text-gray-500 text-sm">
                    Designed and Developed by Ashish Sharma | Inspired by Next-Gen AI Aesthetics.
                </p>
            </footer>
        </div>
    );
};

export default App;