import { Layout, Server, Database } from "lucide-react";

const skillCategories = [
    {
        title: "Frontend Architecture",
        icon: <Layout className="w-5 h-5 text-indigo-400" />,
        glow: "from-indigo-500/20",
        skills: ["React.js", "Next.js", "JavaScript", "Tailwind CSS", "Bootstrap", "HTML", "CSS"]
    },
    {
        title: "Backend Engineering",
        icon: <Server className="w-5 h-5 text-emerald-400" />,
        glow: "from-emerald-500/20",
        skills: ["Node.js", "Express.js"]
    },
    {
        title: "Database & Cloud",
        icon: <Database className="w-5 h-5 text-purple-400" />,
        glow: "from-purple-500/20",
        skills: ["MongoDB", "Supabase", "Firebase"]
    }
];

export default function Skills() {
    return (
        <section id="skills" className="w-full py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
                        My Tech Stack
                    </h2>
                    <p className="text-slate-400 text-base max-w-2xl">
                        The frameworks, databases, and tools I use to build scalable, high-performance applications.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {skillCategories.map((category, idx) => (
                        <div key={idx} className="group relative flex flex-col bg-[#11111f]/80 backdrop-blur-sm border border-[#1e1e2f] rounded-xl overflow-hidden hover:border-[#3f3f46] transition-all duration-300 p-6 md:p-8">
                            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gradient-to-b ${category.glow} to-transparent opacity-40 blur-3xl pointer-events-none transition-opacity group-hover:opacity-60`}></div>
                            
                            <div className="relative z-10 flex items-center gap-4 mb-8">
                                <div className="p-3 bg-[#09090b] border border-[#1e1e2f] rounded-lg shadow-inner">
                                    {category.icon}
                                </div>
                                <h3 className="text-lg font-bold text-white tracking-tight">{category.title}</h3>
                            </div>

                            <div className="relative z-10 flex flex-wrap gap-2.5 mt-auto">
                                {category.skills.map((skill, index) => (
                                    <span key={index} className="text-xs font-mono text-slate-300 bg-white/5 px-3 py-1.5 rounded-md border border-white/10 hover:border-white/20 hover:bg-white/10 transition-colors cursor-default">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}