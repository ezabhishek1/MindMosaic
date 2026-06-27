import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const FadingVideo = ({ src, poster }: { src: string, poster?: string }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [opacity, setOpacity] = useState(0);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handleLoadedData = () => {
            let start: number | null = null;
            const fade = (time: number) => {
                if (!start) start = time;
                const progress = (time - start) / 1000;
                setOpacity(Math.min(progress, 0.4)); // Cap opacity to keep it subtle
                if (progress < 1) {
                    requestAnimationFrame(fade);
                }
            };
            requestAnimationFrame(fade);
        };

        const handleEnded = () => {
            video.currentTime = 0;
            video.play();
        };

        video.addEventListener('loadeddata', handleLoadedData);
        video.addEventListener('ended', handleEnded);

        return () => {
            video.removeEventListener('loadeddata', handleLoadedData);
            video.removeEventListener('ended', handleEnded);
        };
    }, []);

    return (
        <video
            ref={videoRef}
            src={src}
            poster={poster}
            autoPlay
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover -z-10"
            style={{ opacity, transition: 'opacity 1s ease' }}
        />
    );
};

const BlurText = ({ text, className = "" }: { text: string, className?: string }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const words = text.split(" ");

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            filter: "blur(10px)",
        },
    };

    return (
        <motion.div
            ref={ref}
            style={{ overflow: "hidden", display: "flex", flexWrap: "wrap", justifyContent: "center" }}
            variants={container}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className={className}
        >
            {words.map((word, index) => (
                <motion.span variants={child} style={{ marginRight: "0.25em" }} key={index}>
                    {word}
                </motion.span>
            ))}
        </motion.div>
    );
};

const Navbar = () => {
    const navigate = useNavigate();
    return (
        <nav className="fixed top-0 w-full z-50 py-6 px-8 md:px-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center font-heading text-xl text-white">
                    Mind.
                </div>
            </div>
            
            <div className="hidden md:flex items-center gap-8 liquid-glass px-8 py-3 rounded-full text-sm font-medium text-gray-300">
                <a href="#" className="hover:text-white transition-colors">Home</a>
                <a href="#" className="hover:text-white transition-colors">Features</a>
                <a href="#" className="hover:text-white transition-colors">Insights</a>
                <a href="#" className="hover:text-white transition-colors">Safety</a>
                <a href="#" className="hover:text-white transition-colors">About</a>
            </div>

            <button onClick={() => navigate('/login')} className="liquid-glass-strong hover:bg-white/10 px-6 py-3 rounded-full text-sm font-medium text-white transition-all flex items-center gap-2">
                Start Journaling <span className="material-icons-outlined text-sm">arrow_forward</span>
            </button>
        </nav>
    );
};

const HeroSection = () => {
    const navigate = useNavigate();
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
            <FadingVideo src="https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4" />
            
            <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="liquid-glass px-4 py-1.5 rounded-full flex items-center gap-2 mb-8 text-sm"
                >
                    <span className="text-accent">✨ AI Powered</span>
                    <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                    <span className="text-gray-300">Personalized Wellness Insights</span>
                </motion.div>

                <BlurText 
                    text="Understand Your Mind. Before Stress Understands You." 
                    className="font-heading text-5xl md:text-7xl lg:text-8xl italic text-white mb-6 leading-tight"
                />

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl font-body leading-relaxed"
                >
                    An AI-powered wellness companion that helps students journal, detect emotional patterns, discover hidden stress triggers, and receive personalized support throughout their exam journey.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.4 }}
                    className="flex flex-col sm:flex-row items-center gap-4"
                >
                    <button onClick={() => navigate('/login')} className="liquid-glass-strong hover:bg-white/10 px-8 py-4 rounded-full text-white font-medium flex items-center gap-2 transition-all">
                        Start Your Journey <span className="material-icons-outlined text-sm">arrow_forward</span>
                    </button>
                    <button className="px-8 py-4 rounded-full text-gray-300 font-medium flex items-center gap-2 hover:text-white transition-colors">
                        <span className="material-icons-outlined text-accent">play_circle</span> See AI Insights
                    </button>
                </motion.div>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.8 }}
                className="absolute bottom-12 w-full px-8 md:px-16 flex flex-col md:flex-row justify-between items-end gap-8"
            >
                <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-4 md:pb-0">
                    {[
                        { val: "2 min/day", lbl: "Daily Check-ins" },
                        { val: "100+", lbl: "Patterns Detected" },
                        { val: "24/7", lbl: "AI Companion" }
                    ].map((stat, i) => (
                        <div key={i} className="liquid-glass px-6 py-4 rounded-2xl min-w-[140px] flex-shrink-0">
                            <div className="text-xl font-medium text-white mb-1">{stat.val}</div>
                            <div className="text-xs text-gray-400 uppercase tracking-wider">{stat.lbl}</div>
                        </div>
                    ))}
                </div>

                <div className="liquid-glass px-4 py-2 rounded-full flex items-center gap-3 text-xs text-gray-400 flex-shrink-0">
                    Built with: <span className="text-gray-200">Gemini</span> • <span className="text-gray-200">Firebase</span> • <span className="text-gray-200">Vertex AI</span>
                </div>
            </motion.div>
        </section>
    );
};

const CapabilitiesSection = () => {
    const cards = [
        {
            title: "AI Journaling",
            icon: "edit_note",
            tags: ["Emotion Detection", "Sentiment Analysis", "Voice Notes", "Reflection"],
            desc: "AI analyzes natural journal entries to understand emotions, detect recurring themes, and provide meaningful reflections."
        },
        {
            title: "Pattern Recognition",
            icon: "insights",
            tags: ["Stress Trends", "Weekly Reports", "Trigger Mapping", "Personalized Insights"],
            desc: "Identify hidden emotional patterns and understand what truly influences your mood and study habits."
        },
        {
            title: "AI Companion",
            icon: "forum",
            tags: ["24/7 Support", "Grounding", "Mindfulness", "Personalized Guidance"],
            desc: "Receive empathetic conversations and adaptive coping strategies whenever you need emotional support."
        }
    ];

    return (
        <section className="relative min-h-screen py-32 px-8 md:px-16 flex flex-col items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(94,234,212,0.03)_0%,transparent_70%)] -z-10"></div>
            
            <div className="text-center mb-20 max-w-2xl mx-auto">
                <div className="text-accent text-sm font-medium tracking-widest uppercase mb-4">AI Capabilities</div>
                <h2 className="font-heading text-5xl md:text-6xl text-white leading-tight">Supporting Your<br/><span className="text-gray-400 italic">Mental Wellness</span></h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
                {cards.map((card, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.2 }}
                        className="liquid-glass rounded-3xl p-8 hover:bg-white/10 hover:border-white/25 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                    >
                        <div className="w-12 h-12 liquid-glass-strong rounded-2xl flex items-center justify-center text-accent mb-6">
                            <span className="material-icons-outlined">{card.icon}</span>
                        </div>
                        <h3 className="text-2xl font-medium text-white mb-4">{card.title}</h3>
                        <p className="text-gray-400 leading-relaxed mb-8 flex-grow">{card.desc}</p>
                        <div className="flex flex-wrap gap-2">
                            {card.tags.map((tag, j) => (
                                <span key={j} className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

const InsightsSection = () => {
    return (
        <section className="relative min-h-screen py-32 px-8 md:px-16 flex flex-col items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(167,139,250,0.05)_0%,transparent_50%)] -z-10"></div>
            
            <div className="w-full max-w-6xl">
                <div className="mb-12">
                    <h2 className="font-heading text-4xl md:text-5xl text-white mb-4">AI Insights Dashboard</h2>
                    <p className="text-gray-400 max-w-lg">Your emotional data visualized to help you understand trends and prevent burnout.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Chart Area */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-2 liquid-glass rounded-[32px] p-8 min-h-[400px] flex flex-col"
                    >
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-lg font-medium">Stress Trend</h3>
                            <span className="text-xs text-accent liquid-glass px-3 py-1 rounded-full">Last 7 Days</span>
                        </div>
                        
                        {/* Mock Chart */}
                        <div className="flex-grow relative w-full flex items-end justify-between px-2 pb-4 pt-12 border-b border-white/10">
                            {[30, 45, 20, 60, 80, 50, 25].map((h, i) => (
                                <div key={i} className="flex flex-col items-center gap-3 relative group">
                                    <motion.div 
                                        initial={{ height: 0 }}
                                        whileInView={{ height: `${h}%` }}
                                        transition={{ duration: 1, delay: i * 0.1 }}
                                        className="w-12 rounded-t-lg bg-gradient-to-t from-white/5 to-purple/40 relative overflow-hidden"
                                    >
                                        <div className="absolute top-0 w-full h-1 bg-purple"></div>
                                    </motion.div>
                                    <span className="text-xs text-gray-500">Day {i+1}</span>
                                </div>
                            ))}
                            
                            {/* SVG Line Overlay */}
                            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                                <motion.path 
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    whileInView={{ pathLength: 1, opacity: 1 }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    d="M 5,70 Q 20,55 35,80 T 65,40 T 95,75" 
                                    fill="none" 
                                    stroke="#A78BFA" 
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>
                    </motion.div>

                    <div className="flex flex-col gap-6">
                        {/* Sleep Trend */}
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="liquid-glass rounded-[32px] p-8 flex-grow"
                        >
                            <h3 className="text-lg font-medium mb-6">Sleep Quality</h3>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="text-4xl font-heading text-blue">6.5<span className="text-lg text-gray-400">h</span></div>
                                <div className="text-xs text-red-400 bg-red-400/10 px-2 py-1 rounded-full">-1.2h vs last week</div>
                            </div>
                            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "65%" }}
                                    transition={{ duration: 1 }}
                                    className="h-full bg-blue rounded-full"
                                ></motion.div>
                            </div>
                        </motion.div>

                        {/* Themes */}
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="liquid-glass rounded-[32px] p-8 flex-grow"
                        >
                            <h3 className="text-lg font-medium mb-6">Journal Themes</h3>
                            <div className="flex flex-wrap gap-2">
                                {['Comparison', 'Parents', 'Mock Tests', 'Sleep', 'Confidence'].map((theme, i) => (
                                    <span key={i} className="text-sm px-4 py-2 rounded-full liquid-glass-strong text-gray-200">
                                        {theme}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Weekly Insight Card */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="mt-6 liquid-glass-strong rounded-[32px] p-8 md:p-10 border-l-4 border-l-accent"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <span className="material-icons-outlined text-accent">auto_awesome</span>
                        <h3 className="text-accent font-medium tracking-wide text-sm uppercase">Weekly Reflection</h3>
                    </div>
                    <p className="text-xl md:text-2xl text-gray-200 leading-relaxed font-body">
                        I noticed your stress increases after comparing mock test scores with friends. Your confidence improves on days when you sleep more than seven hours. <br/><br/>
                        <span className="text-white font-medium">Would you like to explore these patterns?</span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

const CompanionSection = () => {
    return (
        <section className="relative min-h-screen py-32 px-8 md:px-16 flex flex-col lg:flex-row items-center justify-center gap-16">
            <div className="flex-1 max-w-xl">
                <h2 className="font-heading text-5xl md:text-6xl text-white mb-6">AI Companion</h2>
                <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                    Sometimes you just need someone to talk to. The AI companion understands your context, references past journal entries, and offers personalized coping strategies in real-time.
                </p>
                
                <div className="flex flex-wrap gap-3">
                    {['Breathing Exercise', 'Grounding', 'Journal', 'Talk More'].map((chip, i) => (
                        <div key={i} className="liquid-glass px-4 py-2 rounded-full text-sm text-gray-300 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                            {chip}
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex-1 w-full max-w-md">
                {/* Phone Mockup */}
                <motion.div 
                    initial={{ opacity: 0, y: 50, rotateX: 10 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 1, type: "spring" }}
                    className="liquid-glass rounded-[40px] p-4 aspect-[9/19] w-full max-w-[320px] mx-auto border-t-white/20 border-l-white/20 shadow-2xl relative overflow-hidden"
                >
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-[#08111F] rounded-b-xl z-20"></div>
                    
                    <div className="w-full h-full bg-[#08111F]/80 rounded-[32px] p-4 flex flex-col relative z-10 border border-white/5">
                        <div className="text-center text-xs text-gray-500 mb-6 mt-4">Today, 10:42 PM</div>
                        
                        {/* Messages */}
                        <div className="flex flex-col gap-4 flex-grow">
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                                className="self-end bg-blue-500/20 text-blue-100 p-3 rounded-2xl rounded-tr-sm max-w-[85%] text-sm"
                            >
                                I feel like I'm falling behind everyone.
                            </motion.div>
                            
                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1.5 }}
                                className="self-start liquid-glass text-gray-200 p-3 rounded-2xl rounded-tl-sm max-w-[90%] text-sm"
                            >
                                I noticed you've mentioned comparison several times this week. <br/><br/>
                                Would you like to explore what is making these moments especially difficult?
                            </motion.div>

                            {/* Typing indicator */}
                            <motion.div 
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: [0, 1, 0] }}
                                transition={{ delay: 2.5, duration: 1.5, repeat: Infinity }}
                                className="self-start liquid-glass p-3 rounded-full flex gap-1"
                            >
                                <div className="typing-dot w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                                <div className="typing-dot w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                                <div className="typing-dot w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                            </motion.div>
                        </div>
                        
                        {/* Input area */}
                        <div className="mt-auto h-12 liquid-glass rounded-full flex items-center px-4 justify-between">
                            <span className="text-gray-500 text-sm">Message...</span>
                            <span className="material-icons-outlined text-gray-400">mic</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const SafetySection = () => {
    return (
        <section className="relative min-h-screen py-32 px-8 md:px-16 flex flex-col items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(74,222,128,0.05)_0%,transparent_50%)] -z-10"></div>
            
            <div className="text-center mb-16">
                <h2 className="font-heading text-4xl md:text-5xl text-white mb-4">Privacy & Safety</h2>
                <p className="text-gray-400 max-w-lg mx-auto">Your mental health data is sensitive. We treat it with the highest level of security and clinical responsibility.</p>
            </div>

            <div className="w-full max-w-4xl mb-16 relative">
                {/* Timeline line */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-y-1/2 -z-10"></div>
                
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
                    {[
                        { title: "Routine Stress", icon: "mood", color: "text-blue-400" },
                        { title: "Elevated Concern", icon: "trending_up", color: "text-purple-400" },
                        { title: "Need Extra Support", icon: "support", color: "text-orange-400" },
                        { title: "Professional Help", icon: "local_hospital", color: "text-red-400" }
                    ].map((stage, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.2 }}
                            className="liquid-glass w-full md:w-[22%] aspect-square rounded-2xl flex flex-col items-center justify-center text-center p-4"
                        >
                            <span className={`material-icons-outlined text-3xl mb-3 ${stage.color}`}>{stage.icon}</span>
                            <span className="text-sm font-medium text-white">{stage.title}</span>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl mb-12">
                {['Encrypted Storage', 'Consent-Based Sharing', 'Student Controlled', 'No Journal Sharing'].map((item, i) => (
                    <div key={i} className="liquid-glass px-4 py-3 rounded-xl text-center text-xs text-gray-300">
                        {item}
                    </div>
                ))}
            </div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="liquid-glass-strong border border-white/10 rounded-2xl p-6 md:p-8 w-full max-w-4xl flex items-start gap-4"
            >
                <span className="material-icons-outlined text-success-400 text-2xl mt-1">verified_user</span>
                <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                    <strong className="text-white font-medium">The AI is designed to support—not replace—professional mental healthcare.</strong><br/>
                    In moments of crisis, students are guided toward trusted human support and emergency resources through our multi-layer risk detection engine.
                </p>
            </motion.div>
        </section>
    );
};

const CTASection = () => {
    const navigate = useNavigate();
    return (
        <section className="relative min-h-[70vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
            <FadingVideo src="https://assets.mixkit.co/videos/preview/mixkit-clouds-and-blue-sky-2408-large.mp4" />
            
            <div className="absolute inset-0 bg-[#08111F]/60 backdrop-blur-sm -z-10"></div>

            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 max-w-3xl"
            >
                <h2 className="font-heading text-5xl md:text-7xl text-white mb-6">Start Understanding<br/><i className="text-gray-300">Yourself Better.</i></h2>
                
                <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl mx-auto">
                    Small daily reflections create meaningful long-term change. Begin your AI-powered wellness journey today.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button onClick={() => navigate('/login')} className="liquid-glass-strong hover:bg-white/10 px-8 py-4 rounded-full text-white font-medium transition-all">
                        Start Journaling
                    </button>
                    <button className="liquid-glass hover:bg-white/5 px-8 py-4 rounded-full text-white font-medium transition-all">
                        Explore AI Features
                    </button>
                </div>
            </motion.div>
        </section>
    );
};

export default function LandingPage() {
    return (
        <div className="antialiased selection:bg-accent/30 selection:text-white">
            <Navbar />
            <HeroSection />
            <CapabilitiesSection />
            <InsightsSection />
            <CompanionSection />
            <SafetySection />
            <CTASection />
        </div>
    );
}
