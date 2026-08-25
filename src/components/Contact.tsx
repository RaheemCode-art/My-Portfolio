"use client";

import { Mail, Send, CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";

const GithubIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
    </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
    </svg>
);

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("loading");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: "cc3806b7-1693-4133-b6d1-7c0fda71ee1c",
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                }),
            });

            const result = await response.json();
            if (result.success) {
                setStatus("success");
                setFormData({ name: "", email: "", message: "" });
                setTimeout(() => setStatus("idle"), 5000);
            } else {
                setStatus("error");
            }
        } catch (error) {
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="w-full py-20 relative z-10">
            <div className="max-w-7xl mx-auto px-6 md:px-0">
                <div className="mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-4">
                        Let's Build Something Together
                    </h2>
                    <p className="text-slate-400 text-base max-w-2xl">
                        Feel free to reach out if you're looking for a developer, have a question, or just want to connect.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="flex flex-col justify-center space-y-6">
                        <a
                            href="https://mail.google.com/mail/?view=cm&fs=1&to=iamraheemkandhro@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 p-4 rounded-xl border border-[#1e1e2f] bg-[#0d0d1a] hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(129,140,248,0.1)] group"
                        >
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <Mail className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-slate-300">Email Me</h4>
                                <p className="text-foreground font-medium text-sm mt-0.5">iamraheemkandhro@gmail.com</p>
                            </div>
                        </a>

                        <a
                            href="https://www.linkedin.com/in/abdul-raheem-kandhro-a73765388/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 p-4 rounded-xl border border-[#1e1e2f] bg-[#0d0d1a] hover:border-[#3b82f6]/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] group"
                        >
                            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                                <LinkedinIcon className="w-5 h-5 text-blue-400" />
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-slate-300">Connect on LinkedIn</h4>
                                <p className="text-foreground font-medium text-sm mt-0.5">Abdul Raheem Kandhro</p>
                            </div>
                        </a>

                        <a
                            href="https://github.com/RaheemCode-art"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 p-4 rounded-xl border border-[#1e1e2f] bg-[#0d0d1a] hover:border-white/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] group"
                        >
                            <div className="w-12 h-12 rounded-full bg-slate-700/30 flex items-center justify-center group-hover:bg-slate-700/50 transition-colors">
                                <GithubIcon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-slate-300">Check my GitHub</h4>
                                <p className="text-foreground font-medium text-sm mt-0.5">@RaheemCode-art</p>
                            </div>
                        </a>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6 md:p-8 rounded-2xl border border-[#1e1e2f] bg-[#0d0d1a]">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="text-sm font-medium text-slate-300">Name</label>
                            <input
                                type="text"
                                id="name"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                placeholder="John Doe"
                                className="bg-[#111122] border border-[#1e1e2f] rounded-lg px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-slate-600"
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className="text-sm font-medium text-slate-300">Email</label>
                            <input
                                type="email"
                                id="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                placeholder="john@example.com"
                                className="bg-[#111122] border border-[#1e1e2f] rounded-lg px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-slate-600"
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="text-sm font-medium text-slate-300">Message</label>
                            <textarea
                                id="message"
                                rows={4}
                                required
                                value={formData.message}
                                onChange={(e) => setFormData({...formData, message: e.target.value})}
                                placeholder="How can I help you?"
                                className="bg-[#111122] border border-[#1e1e2f] rounded-lg px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none placeholder:text-slate-600"
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            disabled={status === "loading" || status === "success"}
                            className="mt-2 flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover disabled:opacity-70 disabled:hover:bg-primary text-white px-6 py-3.5 rounded-lg text-sm font-medium transition-all shadow-[0_0_15px_rgba(129,140,248,0.3)] hover:shadow-[0_0_25px_rgba(129,140,248,0.5)] disabled:shadow-none"
                        >
                            {status === "loading" ? (
                                <><Loader2 className="w-4 h-4 animate-spin" /><span>Sending...</span></>
                            ) : status === "success" ? (
                                <><CheckCircle2 className="w-4 h-4 text-emerald-300" /><span>Sent Successfully!</span></>
                            ) : (
                                <><Send className="w-4 h-4" /><span>Send Message</span></>
                            )}
                        </button>
                        {status === "error" && (
                            <p className="text-red-400 text-xs text-center mt-2">Something went wrong. Please try again.</p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}