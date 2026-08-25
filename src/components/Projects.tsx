import { ArrowUpRight, Star } from "lucide-react";
import Link from "next/link";

const GithubIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
    </svg>
);

const BarChartGraphic = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" className="text-[#3b82f6]">
        <rect x="3" y="16" width="3" height="4" rx="1"></rect>
        <rect x="8" y="12" width="3" height="8" rx="1"></rect>
        <rect x="13" y="8" width="3" height="12" rx="1"></rect>
        <rect x="18" y="4" width="3" height="16" rx="1"></rect>
    </svg>
);

const GaugeGraphic = () => (
    <div className="relative flex items-center justify-center w-12 h-12 rounded-full border-2 border-[#a855f7]">
        <span className="text-[#a855f7] text-sm font-bold">92</span>
        <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-[#a855f7]"></div>
    </div>
);

const NetworkGraphic = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#10b981]">
        <circle cx="12" cy="5" r="2"></circle>
        <circle cx="19" cy="12" r="2"></circle>
        <circle cx="5" cy="12" r="2"></circle>
        <circle cx="12" cy="19" r="2"></circle>
        <line x1="10.59" y1="6.41" x2="6.41" y2="10.59" strokeDasharray="2 2"></line>
        <line x1="13.41" y1="6.41" x2="17.59" y2="10.59" strokeDasharray="2 2"></line>
        <line x1="6.41" y1="13.41" x2="10.59" y2="17.59" strokeDasharray="2 2"></line>
        <line x1="17.59" y1="13.41" x2="13.41" y2="17.59" strokeDasharray="2 2"></line>
    </svg>
);

const projectsData = [
    {
        id: 1,
        title: "AI Snippet Hub",
        problem: "Developers struggle to manage code snippets and detect syntax bugs instantly without leaving their environment.",
        built: "An AI-powered code platform featuring an interactive assistant for real-time reviews and performance optimizations.",
        tags: ["Next.js", "Groq API", "Context API"],
        liveUrl: "https://ai-snippet-hub-by-ab-raheem.vercel.app/",
        githubUrl: "https://github.com/RaheemCode-art/Ai-Snippet-Hub",
        category: "AI PLATFORM",
        browserLink: "app.aisnippethub.com",
        graphicText: "LLAMA-3.1-8B • INTEGRATION",
        graphicType: "network",
        glowColor: "from-[#10b981]/20"
    },
    {
        id: 2,
        title: "Dvago Clone",
        problem: "Users needed a seamless, real-time shopping experience with instant cart updates and secure data handling.",
        built: "A full e-commerce web application with user authentication, dynamic cart, and live product search.",
        tags: ["Next.js", "Supabase", "Tailwind CSS"],
        liveUrl: "https://dvago-clone-by-ab-raheem.vercel.app/",
        githubUrl: "https://github.com/RaheemCode-art/DVAGO-Clone",
        category: "E-COMMERCE",
        browserLink: "dvago-clone.vercel.app",
        graphicText: "$0.0k / MRR • LIVE DB",
        graphicType: "chart",
        glowColor: "from-[#3b82f6]/20"
    },
    {
        id: 3,
        title: "AI Fitness Coach",
        problem: "Individuals lacked accessible tools for instant posture analysis and personalized dietary planning.",
        built: "A fitness platform analyzing posture photos to determine BMI, alongside AI-driven personalized diet and workout generation.",
        tags: ["Groq API", "JWT", "Full-Stack"],
        liveUrl: "https://ai-hackathon-project-delta.vercel.app/",
        githubUrl: "https://github.com/RaheemCode-art/AI-hackathon-project",
        category: "AI SAAS",
        browserLink: "aifitnesscoach.pro",
        graphicText: "98% ACCURACY • POSTURE",
        graphicType: "gauge",
        glowColor: "from-[#a855f7]/20"
    },
    {
        id: 4,
        title: "School Portal",
        problem: "Administrators faced delays and page reloads while updating and managing student records daily.",
        built: "A CRUD application utilizing MVC pattern and RESTful APIs for instant UI updates without page reloads.",
        tags: ["Node.js", "Express", "MongoDB"],
        liveUrl: "https://raheem-code-art-full-stack-school-by-ab-raheem.vercel.app",
        githubUrl: "https://github.com/RaheemCode-art/RaheemCode-art-Full-Stack-School-Management-System",
        category: "MANAGEMENT",
        browserLink: "school-management.app",
        graphicText: "REST API • MVC PATTERN",
        graphicType: "network",
        glowColor: "from-[#10b981]/20"
    },
    {
        id: 5,
        title: "Currency Exchange",
        problem: "Traders required a fast, delay-free interface to check accurate financial data and market rates.",
        built: "A responsive currency conversion app integrating live exchange rate APIs for instant and accurate financial data.",
        tags: ["React.js", "REST API", "Tailwind"],
        liveUrl: "https://corrency-converter-by-ab-raheem.netlify.app/",
        githubUrl: "https://github.com/RaheemCode-art/live-Currency-Changer-project",
        category: "FINTECH APP",
        browserLink: "exchange-rates.app",
        graphicText: "LIVE DATA • FOREX",
        graphicType: "chart",
        glowColor: "from-[#3b82f6]/20"
    },
    {
        id: 6,
        title: "TeleMed AI",
        problem: "Patients struggled to understand complex medical PDFs and needed a simple way to consult doctors remotely.",
        built: "A telemedicine MVP connecting users via real-time text consultation with AI-powered simple medical report summaries.",
        tags: ["Next.js", "Supabase", "Gemini API"],
        liveUrl: "https://telemed-ai.vercel.app/",
        githubUrl: "https://github.com/RaheemCode-art/telemed-ai",
        category: "HEALTHCARE",
        browserLink: "telemed-ai.vercel.app",
        graphicText: "REAL-TIME • AI SUMMARIES",
        graphicType: "gauge",
        glowColor: "from-[#a855f7]/20"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="w-full py-24 relative z-10">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
                        Projects I've Built.
                    </h2>
                    <p className="text-slate-400 text-lg max-w-2xl">
                        A collection of full-stack applications and AI tools I've built from scratch to solve practical problems and apply my MERN stack skills.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projectsData.map((project) => (
                        <div
                            key={project.id}
                            className="group flex flex-col bg-[#121217]/90 backdrop-blur-sm border border-[#27272a] rounded-xl overflow-hidden hover:border-[#3f3f46] transition-colors duration-300"
                        >
                            <div className="flex items-center px-4 py-3 border-b border-[#27272a] bg-[#18181b]">
                                <div className="flex space-x-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#3f3f46]"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#3f3f46]"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#3f3f46]"></div>
                                </div>
                                <div className="mx-auto text-[11px] text-slate-500 font-mono tracking-widest lowercase">
                                    {project.browserLink}
                                </div>
                            </div>

                            <div className="h-44 relative flex items-end justify-between px-6 pb-6 border-b border-[#27272a] overflow-hidden bg-[#09090b]/40">
                                <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b ${project.glowColor} to-transparent opacity-40 blur-3xl`}></div>
                                
                                <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:24px_24px] opacity-10"></div>

                                <div className="relative z-10 text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                                    {project.graphicText}
                                </div>

                                <div className="relative z-10 opacity-90">
                                    {project.graphicType === "chart" && <BarChartGraphic />}
                                    {project.graphicType === "gauge" && <GaugeGraphic />}
                                    {project.graphicType === "network" && <NetworkGraphic />}
                                </div>
                            </div>

                            <div className="p-6 md:p-8 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-6 gap-4">
                                    <div className="flex items-center flex-wrap gap-3">
                                        <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                                            {project.title}
                                        </h3>
                                        <span className="flex items-center gap-1 text-[9px] font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-2 py-0.5 rounded">
                                            <Star className="w-3 h-3 fill-amber-400" /> Featured
                                        </span>
                                    </div>
                                    <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest whitespace-nowrap mt-1.5">
                                        {project.category}
                                    </span>
                                </div>

                                <div className="mb-6">
                                    <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">
                                        Problem Solved
                                    </h4>
                                    <p className="text-sm text-slate-300 leading-relaxed">
                                        {project.problem}
                                    </p>
                                </div>

                                <div className="mb-8">
                                    <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">
                                        What I Built
                                    </h4>
                                    <p className="text-sm text-slate-300 leading-relaxed">
                                        {project.built}
                                    </p>
                                </div>

                                <div className="mb-8 flex-grow">
                                    <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-3">
                                        Tech Stack
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag, index) => (
                                            <span
                                                key={index}
                                                className="text-[11px] font-mono text-slate-300 bg-transparent px-3 py-1 rounded-full border border-[#3f3f46]"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-6 border-t border-[#27272a] mt-auto">
                                    <Link
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-xs font-mono uppercase tracking-wider"
                                    >
                                        <GithubIcon className="w-4 h-4" />
                                        <span>Source</span>
                                    </Link>
                                    <Link
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary hover:text-primary-hover transition-colors flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider"
                                    >
                                        <span>View Live</span>
                                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}