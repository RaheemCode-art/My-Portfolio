import { Briefcase, GraduationCap, Code2 } from "lucide-react";

const experienceData = [
  {
    id: 1,
    role: "Full-Stack Web Development Intern",
    organization: "Interncred",
    date: "Recent",
    icon: <Briefcase className="w-5 h-5 text-emerald-400" />,
    description: "Developed and maintained full-stack web applications. Handled responsive website design and interactive interface development.",
    skills: ["React", "Next.js", "Node.js", "Tailwind"]
  },
  {
    id: 2,
    role: "Software Engineering Intern",
    organization: "Hex Softwares Pvt. Ltd.",
    date: "Previous",
    icon: <Briefcase className="w-5 h-5 text-emerald-400" />,
    description: "Collaborated on various software development projects, focusing on modern frontend technologies and API integrations.",
    skills: ["JavaScript", "React", "API Integration"]
  },
  {
    id: 3,
    role: "MERN Stack Development",
    organization: "Saylani Mass IT Training (SMIT)",
    date: "July 2025 - July 2026",
    icon: <Code2 className="w-5 h-5 text-indigo-400" />,
    description: "Intensive training program specializing in MERN stack development. Building and deploying scalable full-stack applications.",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js"]
  },
  {
    id: 4,
    role: "B.E. Software Engineering",
    organization: "University of Sindh, Jamshoro",
    date: "2025 - Present",
    icon: <GraduationCap className="w-5 h-5 text-purple-400" />,
    description: "Pursuing Bachelor of Engineering. Focusing on core software engineering principles, algorithms, and modern architecture.",
    skills: ["Software Engineering", "Algorithms", "Problem Solving"]
  }
];

export default function WorkExperience() {
  return (
    <section id="work" className="w-full py-20 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-4">
            Experience & Education
          </h2>
          <p className="text-slate-400 text-base max-w-2xl">
            My professional journey, academic background, and continuous learning path.
          </p>
        </div>

        <div className="relative border-l border-[#1e1e2f] ml-4 md:ml-2 space-y-14">
          {experienceData.map((item) => (
            <div key={item.id} className="relative pl-10 md:pl-12 group">
              <div className="absolute -left-[22px] top-0 w-11 h-11 rounded-full bg-[#111122] border border-[#1e1e2f] flex items-center justify-center group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(129,140,248,0.2)] transition-all duration-300">
                {item.icon}
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {item.role}
                </h3>
                <span className="text-xs font-mono text-slate-500 bg-[#111122]/80 backdrop-blur-sm px-3 py-1 rounded-full border border-[#1e1e2f] w-fit">
                  {item.date}
                </span>
              </div>

              <h4 className="text-sm font-medium text-slate-300 mb-4">
                {item.organization}
              </h4>

              <p className="text-sm text-slate-400 mb-5 leading-relaxed max-w-2xl">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {item.skills.map((skill, index) => (
                  <span 
                    key={index} 
                    className="text-[10px] font-medium text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5"
                  >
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