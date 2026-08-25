"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const offsetTop = targetElement.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-surface-border py-4"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-primary/10 text-primary font-bold w-10 h-10 flex items-center justify-center rounded-xl border border-primary/20 group-hover:border-primary/50 transition-colors">
            AR
          </div>
          <div>
            <h1 className="font-semibold text-foreground text-sm tracking-wide">
              Abdul Raheem Kandhro
            </h1>
            <p className="text-[10px] text-foreground/50 tracking-widest uppercase">
              Full-Stack Developer
            </p>
          </div>
        </Link>


        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/70">
          <Link 
            href="#skills" 
            onClick={(e) => handleScrollTo(e, 'skills')}
            className="hover:text-foreground transition-colors"
          >
            Skills
          </Link>
          
          <Link 
            href="#work" 
            onClick={(e) => handleScrollTo(e, 'work')}
            className="hover:text-foreground transition-colors"
          >
            Work
          </Link>
          <Link 
            href="#projects" 
            onClick={(e) => handleScrollTo(e, 'projects')}
            className="hover:text-foreground transition-colors"
          >
            Projects
          </Link>
          <Link 
            href="#contact" 
            onClick={(e) => handleScrollTo(e, 'contact')}
            className="hover:text-foreground transition-colors"
          >
            Contact
          </Link>
        </div>

        <Link
          href="#contact"
          onClick={(e) => handleScrollTo(e, 'contact')}
          className="hidden md:inline-flex bg-primary hover:bg-primary-hover text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-[0_0_15px_rgba(129,140,248,0.3)] hover:shadow-[0_0_25px_rgba(129,140,248,0.5)]"
        >
          Work With Me
        </Link>

      
        <button 
          className="md:hidden text-foreground hover:text-primary transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#0d0d1a] border-b border-[#1e1e2f] shadow-2xl flex flex-col p-6 gap-6 items-center">
          <Link 
            href="#skills" 
            onClick={(e) => handleScrollTo(e, 'skills')}
            className="text-foreground/80 hover:text-primary font-medium transition-colors"
          >
            Skills
          </Link>
          <Link 
            href="#work" 
            onClick={(e) => handleScrollTo(e, 'work')}
            className="text-foreground/80 hover:text-primary font-medium transition-colors"
          >
            Work
          </Link>
          <Link 
            href="#projects" 
            onClick={(e) => handleScrollTo(e, 'projects')}
            className="text-foreground/80 hover:text-primary font-medium transition-colors"
          >
            Projects
          </Link>
          <Link 
            href="#contact" 
            onClick={(e) => handleScrollTo(e, 'contact')}
            className="text-foreground/80 hover:text-primary font-medium transition-colors"
          >
            Contact
          </Link>
          <Link
            href="#contact"
            onClick={(e) => handleScrollTo(e, 'contact')}
            className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-full text-sm font-semibold transition-all shadow-[0_0_15px_rgba(129,140,248,0.3)]"
          >
            Work With Me
          </Link>
        </div>
      )}
    </nav>
  );
}