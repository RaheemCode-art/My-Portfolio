"use client";

import AnimatedBackground from "@/components/AnimatedBackground";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import WorkExperience from "@/components/WorkExperience";
import Contact from "@/components/Contact";
import { useState, useEffect } from "react";

const DownloadIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" x2="12" y1="15" y2="3"></line>
    </svg>
);

export default function Home() {
    const images = ["/profile1.jpg", "/profile2.jpg", "/profile3.jpg"];
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [images.length]);

    return (
        <>
            <AnimatedBackground />

            <div className="relative min-h-[90vh] flex items-center pt-24 pb-16 z-10 max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
                    
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                        {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#11111f] border border-[#1e1e2f] text-emerald-400 text-xs font-mono mb-6 uppercase tracking-wider shadow-[0_0_15px_rgba(52,211,153,0.1)]">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                            Open for full-stack roles
                        </div> */}

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
                            Hi, I am Abdul Raheem. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">MERN Stack Developer</span>.
                        </h1>

                        <p className="text-slate-400 text-base md:text-lg max-w-xl mb-10 leading-relaxed">
                            I am a 2nd-year Software Engineering student and a certified MERN Stack Developer from SMIT. My goal is to work on real-world projects, solve practical problems, and continuously grow my skills.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <a
                                href="#contact"
                                className="bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-full text-sm font-semibold transition-all shadow-[0_0_20px_rgba(129,140,248,0.3)] hover:shadow-[0_0_30px_rgba(129,140,248,0.5)]"
                            >
                                Start a Project
                            </a>

                            <a
                                href="/Abdul_Raheem_Resume.pdf"
                                download
                                className="flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-sm"
                            >
                                <DownloadIcon className="w-4 h-4" />
                                <span>Download Resume</span>
                            </a>
                        </div>
                    </div>

                    <div className="relative flex justify-center lg:justify-end mt-12 lg:mt-0">
                        <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px]">
                            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
                            <div className="relative w-full h-full rounded-full border border-[#1e1e2f] bg-[#11111f] overflow-hidden shadow-[0_0_30px_rgba(129,140,248,0.1)] group hover:border-primary/50 transition-all duration-500">
                                {images.map((src, index) => (
                                    <img
                                        key={src}
                                        src={src}
                                        alt={`Abdul Raheem Kandhro ${index + 1}`}
                                        className={`absolute inset-0 w-full h-full object-cover object-top grayscale-[15%] group-hover:grayscale-0 transition-opacity duration-1000 ${
                                            index === currentImage ? "opacity-100" : "opacity-0"
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <Skills />
            <WorkExperience />
            <Projects />
            <Contact />

            <footer className="w-full py-6 border-t border-[#1e1e2f] mt-12 relative z-10">
                <div className="max-w-7xl mx-auto px-6 text-center text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} Abdul Raheem Kandhro.</p>
                </div>
            </footer>
        </>
    );
}