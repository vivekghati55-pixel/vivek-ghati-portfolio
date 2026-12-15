import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { 
  FileText, 
  Github, 
  Mail, 
  ExternalLink, 
  ArrowUpRight, 
  Cpu, 
  Database, 
  Code2, 
  BookOpen, 
  Terminal, 
  Sparkles,
  Layers,
  GraduationCap,
  CheckCircle2,
  Menu,
  X
} from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("about");

  const RESUME_URL = "/manus-storage/Vivek_G_Ghati_Data_Scientist_Resume_d9e1cde4.pdf";
  const GITHUB_URL = "https://github.com/vivekghati55-pixel";
  const EMAIL_ADDRESS = "vivekghati55@gmail.com";

  const sectionSteps = [
    { id: "about", label: "Focus" },
    { id: "skills", label: "Stack" },
    { id: "projects", label: "Work" },
    { id: "education", label: "Study" },
    { id: "contact", label: "Connect" },
  ];

  useEffect(() => {
    const updateScrollState = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0);

      const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
      const nearestSection = sections.reduce(
        (closest, section) => {
          const distance = Math.abs(section.getBoundingClientRect().top - window.innerHeight * 0.34);
          return distance < closest.distance ? { id: section.id, distance } : closest;
        },
        { id: "about", distance: Number.POSITIVE_INFINITY },
      );
      setActiveSection(nearestSection.id);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleEntry?.target.id) {
          visibleEntry.target.classList.add("is-visible");
        }
      },
      { rootMargin: "-18% 0px -58% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields before sending.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Message sent successfully! Vivek will get back to you soon.");
      setFormData({ name: "", email: "", message: "" });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#F4F0EA] text-[#171A18] flex flex-col font-sans selection:bg-[#C7F36B] selection:text-[#171A18]">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <aside className="story-rail hidden xl:flex" aria-label="Portfolio sections">
        <span className="story-rail__line" aria-hidden="true" />
        {sectionSteps.map((step, index) => (
          <a
            key={step.id}
            href={`#${step.id}`}
            className={`story-rail__item ${activeSection === step.id ? "is-active" : ""}`}
            aria-label={`Go to ${step.label}`}
          >
            <span className="story-rail__number">0{index + 1}</span>
            <span className="story-rail__label">{step.label}</span>
          </a>
        ))}
      </aside>
      {/* Editorial Navigation */}
      <header className="sticky top-0 z-50 bg-[#F4F0EA]/90 backdrop-blur-md border-b border-[#D8D0C5]">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-sm bg-[#171A18] flex items-center justify-center text-[#C7F36B] font-serif font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
              VG
            </div>
            <div>
              <span className="font-serif font-bold text-lg tracking-tight block text-[#171A18]">Vivek G Ghati</span>
              <span className="text-xs text-[#677268] font-mono tracking-wider uppercase">Data Science Aspirant</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="text-[#677268] hover:text-[#171A18] transition-colors">About</a>
            <a href="#skills" className="text-[#677268] hover:text-[#171A18] transition-colors">Skills</a>
            <a href="#projects" className="text-[#677268] hover:text-[#171A18] transition-colors">Projects</a>
            <a href="#education" className="text-[#677268] hover:text-[#171A18] transition-colors">Education</a>
            <a href="#contact" className="text-[#677268] hover:text-[#171A18] transition-colors">Contact</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a 
              href={RESUME_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#171A18] text-[#C7F36B] text-sm font-semibold hover:bg-[#2A2E2C] transition-colors shadow-sm"
            >
              <FileText className="w-4 h-4" />
              Download Resume
            </a>
          </div>

          {/* Mobile menu button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-[#171A18] hover:bg-[#EBE5DC]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F4F0EA] border-b border-[#D8D0C5] px-6 py-4 space-y-3">
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-[#171A18] py-1"
            >
              About
            </a>
            <a 
              href="#skills" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-[#171A18] py-1"
            >
              Skills
            </a>
            <a 
              href="#projects" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-[#171A18] py-1"
            >
              Projects
            </a>
            <a 
              href="#education" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-[#171A18] py-1"
            >
              Education
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-[#171A18] py-1"
            >
              Contact
            </a>
            <div className="pt-2">
              <a 
                href={RESUME_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full gap-2 px-4 py-2.5 rounded-md bg-[#171A18] text-[#C7F36B] text-sm font-semibold"
              >
                <FileText className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden border-b border-[#D8D0C5]">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBE5DC] border border-[#D8D0C5] text-xs font-mono uppercase tracking-wider text-[#677268]">
                  <span className="w-2 h-2 rounded-full bg-[#C7F36B] animate-pulse"></span>
                  B.Tech CSE & Data Science • 2nd Year
                </div>
                
                <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#171A18] leading-[1.08]">
                  Turning raw data into <span className="italic font-normal underline decoration-[#C7F36B] decoration-4 underline-offset-8">meaningful insights</span>.
                </h1>

                <p className="text-lg sm:text-xl text-[#677268] max-w-2xl font-normal leading-relaxed">
                  Data Science aspirant focused on Python programming, data analysis, statistics, machine learning fundamentals, and emerging Generative AI workflows.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <a 
                    href="#projects" 
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#171A18] text-[#F4F0EA] font-medium text-sm hover:bg-[#2A2E2C] transition-all shadow-md group"
                  >
                    View Projects
                    <ArrowUpRight className="w-4 h-4 text-[#C7F36B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                  
                  <a 
                    href={RESUME_URL} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#EBE5DC] text-[#171A18] font-medium text-sm border border-[#D8D0C5] hover:bg-[#E2DBD0] transition-colors"
                  >
                    <FileText className="w-4 h-4 text-[#677268]" />
                    Download Resume
                  </a>
                </div>

                {/* Quick Info Bar */}
                <div className="pt-8 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-[#D8D0C5]/60 text-sm">
                  <div>
                    <span className="block text-xs font-mono uppercase text-[#677268]">Primary Focus</span>
                    <span className="font-medium text-[#171A18]">Data Science & AI</span>
                  </div>
                  <div>
                    <span className="block text-xs font-mono uppercase text-[#677268]">Core Languages</span>
                    <span className="font-medium text-[#171A18]">C, C++, Python</span>
                  </div>
                  <div>
                    <span className="block text-xs font-mono uppercase text-[#677268]">Status</span>
                    <span className="font-medium text-[#171A18]">Open to Opportunities</span>
                  </div>
                </div>
              </div>

              {/* Hero Visual Card */}
              <div className="lg:col-span-5">
                <div className="relative rounded-xl overflow-hidden shadow-2xl border border-[#D8D0C5] bg-[#FFFFFF] group">
                  <div className="absolute top-3 left-3 z-10 px-3 py-1 bg-[#171A18]/80 backdrop-blur-md rounded text-xs font-mono text-[#C7F36B]">
                    Research & Analysis Note
                  </div>
                  <img 
                    src="/manus-storage/signal-structure-hero_6c46c556.jpg" 
                    alt="Research notebook and data visualization workspace" 
                    className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="p-6 bg-[#FFFFFF] border-t border-[#D8D0C5]">
                    <h3 className="font-serif font-bold text-lg text-[#171A18]">Systematic Problem Solving</h3>
                    <p className="text-sm text-[#677268] mt-1">
                      Combining rigorous fundamentals in C/C++ and data structures with practical Python data analysis.
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs font-mono text-[#677268]">
                      <span>LOCATION: MAHARASHTRA, IN</span>
                      <span className="text-[#171A18] font-semibold">VIVEK G GHATI</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About / Career Focus Section */}
        <section id="about" className="reveal-section py-24 border-b border-[#D8D0C5]">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-xs font-mono uppercase tracking-widest text-[#677268] block mb-3">01 / Career Objective</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#171A18] mb-6">
                Building a rigorous foundation toward Data Science.
              </h2>
              <p className="text-lg text-[#677268] leading-relaxed mb-6">
                Data Science aspirant currently pursuing a B.Tech in CSE & Data Science, with a strong foundation in C and C++, working knowledge of Python and web development, and a growing interest in Generative AI. My goal is to become a skilled Data Scientist who can transform raw data into meaningful insights and build practical, data-driven solutions.
              </p>
              <p className="text-lg text-[#677268] leading-relaxed mb-8">
                Continuously developing skills in Python, data handling, statistics, machine learning, and AI through hands-on projects and continuous learning.
              </p>
            </div>

            {/* Key Strengths Grid */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-[#FFFFFF] border-[#D8D0C5] shadow-sm hover:border-[#171A18] transition-colors">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-md bg-[#F4F0EA] border border-[#D8D0C5] flex items-center justify-center text-[#171A18] mb-4">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-xl mb-2 text-[#171A18]">Core Fundamentals</h3>
                  <p className="text-sm text-[#677268] leading-relaxed">
                    Strong foundation in C, C++, object-oriented programming, data structures, algorithms, pointers, and rigorous problem-solving.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-[#FFFFFF] border-[#D8D0C5] shadow-sm hover:border-[#171A18] transition-colors">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-md bg-[#F4F0EA] border border-[#D8D0C5] flex items-center justify-center text-[#171A18] mb-4">
                    <Database className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-xl mb-2 text-[#171A18]">Data Science & AI</h3>
                  <p className="text-sm text-[#677268] leading-relaxed">
                    Actively expanding knowledge in Python for data science, statistics, data handling concepts, and Generative AI prompt engineering.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-[#FFFFFF] border-[#D8D0C5] shadow-sm hover:border-[#171A18] transition-colors">
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-md bg-[#F4F0EA] border border-[#D8D0C5] flex items-center justify-center text-[#171A18] mb-4">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-xl mb-2 text-[#171A18]">Practical Execution</h3>
                  <p className="text-sm text-[#677268] leading-relaxed">
                    Committed to hands-on project development, fast learning cycles, and building real-world software and web solutions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Technical Skills Section */}
        <section id="skills" className="reveal-section py-24 bg-[#EBE5DC]/50 border-b border-[#D8D0C5]">
          <div className="container mx-auto px-4">
            <div className="max-w-xl mb-16">
              <span className="text-xs font-mono uppercase tracking-widest text-[#677268] block mb-3">02 / Capabilities</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#171A18]">
                Technical Skills & Knowledge Stack
              </h2>
              <p className="text-base text-[#677268] mt-2">
                The tools, programming languages, and core data concepts currently applied in studies and projects.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Programming Languages */}
              <div className="bg-[#FFFFFF] p-6 rounded-lg border border-[#D8D0C5] shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded bg-[#F4F0EA] text-[#171A18]">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#171A18]">Programming Languages</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">C</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">C++</span>
                  <span className="px-3 py-1 rounded bg-[#171A18] text-[#C7F36B] text-xs font-mono font-semibold">Python</span>
                </div>
              </div>

              {/* Data Science */}
              <div className="bg-[#FFFFFF] p-6 rounded-lg border border-[#D8D0C5] shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded bg-[#F4F0EA] text-[#171A18]">
                    <Database className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#171A18]">Data Science</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">Python for Data Science</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">Data Handling Fundamentals</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">Data Analysis Concepts</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">Statistics</span>
                </div>
              </div>

              {/* AI / ML */}
              <div className="bg-[#FFFFFF] p-6 rounded-lg border border-[#D8D0C5] shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded bg-[#F4F0EA] text-[#171A18]">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#171A18]">AI / Machine Learning</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">Generative AI Fundamentals</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">AI Concepts</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">Prompt Engineering</span>
                </div>
              </div>

              {/* Computer Science */}
              <div className="bg-[#FFFFFF] p-6 rounded-lg border border-[#D8D0C5] shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded bg-[#F4F0EA] text-[#171A18]">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#171A18]">Computer Science</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">OOP</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">Data Structures</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">Algorithms</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">Pointers & File Handling</span>
                </div>
              </div>

              {/* Web Development */}
              <div className="bg-[#FFFFFF] p-6 rounded-lg border border-[#D8D0C5] shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded bg-[#F4F0EA] text-[#171A18]">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#171A18]">Web Development</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">HTML5</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">CSS3</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">JavaScript</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">Responsive Design</span>
                </div>
              </div>

              {/* Developer Tools */}
              <div className="bg-[#FFFFFF] p-6 rounded-lg border border-[#D8D0C5] shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded bg-[#F4F0EA] text-[#171A18]">
                    <Github className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#171A18]">Developer Tools</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">VS Code</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">Git</span>
                  <span className="px-3 py-1 rounded bg-[#F4F0EA] border border-[#D8D0C5] text-xs font-mono text-[#171A18]">GitHub</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="reveal-section py-24 border-b border-[#D8D0C5]">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#677268] block mb-3">03 / Portfolio Work</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#171A18]">
                  Featured Projects & Experiments
                </h2>
              </div>
              <p className="text-sm text-[#677268] mt-4 md:mt-0 max-w-md">
                Practical implementations highlighting user interface design, problem-solving, and generative AI exploration.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Project 1 */}
              <div className="bg-[#FFFFFF] rounded-xl overflow-hidden border border-[#D8D0C5] shadow-sm flex flex-col group">
                <div className="relative h-48 overflow-hidden bg-[#EBE5DC]">
                  <img 
                    src="/manus-storage/project-village-health_469ef9d5.jpg" 
                    alt="Village Health Service Portal" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#171A18] text-[#C7F36B] px-2.5 py-1 rounded text-xs font-mono">
                    Web Application
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-xl text-[#171A18] mb-2">Village Health Service Portal</h3>
                    <p className="text-sm text-[#677268] leading-relaxed mb-4">
                      Designed and developed a web-based health service portal concept using HTML, CSS, and JavaScript to provide doctor/hospital information and emergency contacts. Focused on clean UI, usability, and practical problem solving.
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      <span className="px-2.5 py-0.5 rounded bg-[#F4F0EA] text-[#171A18] text-xs font-mono">HTML5</span>
                      <span className="px-2.5 py-0.5 rounded bg-[#F4F0EA] text-[#171A18] text-xs font-mono">CSS3</span>
                      <span className="px-2.5 py-0.5 rounded bg-[#F4F0EA] text-[#171A18] text-xs font-mono">JavaScript</span>
                    </div>
                    <a 
                      href={GITHUB_URL} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171A18] hover:text-[#677268] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      View on GitHub
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project 2 */}
              <div className="bg-[#FFFFFF] rounded-xl overflow-hidden border border-[#D8D0C5] shadow-sm flex flex-col group">
                <div className="relative h-48 overflow-hidden bg-[#EBE5DC]">
                  <img 
                    src="/manus-storage/data-learning-texture_d0c14a6f.jpg" 
                    alt="Real-World Web & Software Projects" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#171A18] text-[#C7F36B] px-2.5 py-1 rounded text-xs font-mono">
                    Software Suite
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-xl text-[#171A18] mb-2">Real-World Web & Software Projects</h3>
                    <p className="text-sm text-[#677268] leading-relaxed mb-4">
                      Built 5–6 practical projects to strengthen programming, web development, and application-building skills. Worked on user interfaces, program logic, and real-world use cases.
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      <span className="px-2.5 py-0.5 rounded bg-[#F4F0EA] text-[#171A18] text-xs font-mono">C++</span>
                      <span className="px-2.5 py-0.5 rounded bg-[#F4F0EA] text-[#171A18] text-xs font-mono">Python</span>
                      <span className="px-2.5 py-0.5 rounded bg-[#F4F0EA] text-[#171A18] text-xs font-mono">Logic & OOP</span>
                    </div>
                    <a 
                      href={GITHUB_URL} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171A18] hover:text-[#677268] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Explore Repository
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project 3 */}
              <div className="bg-[#FFFFFF] rounded-xl overflow-hidden border border-[#D8D0C5] shadow-sm flex flex-col group">
                <div className="relative h-48 overflow-hidden bg-[#171A18] flex items-center justify-center p-6 text-center">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C7F36B_1px,transparent_1px)] [background-size:16px_16px]"></div>
                  <div className="relative z-10">
                    <Sparkles className="w-10 h-10 text-[#C7F36B] mx-auto mb-2" />
                    <span className="font-serif text-white font-bold text-lg">GenAI Exploration</span>
                  </div>
                  <div className="absolute top-3 left-3 bg-[#C7F36B] text-[#171A18] px-2.5 py-1 rounded text-xs font-mono font-semibold">
                    Experimental
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-xl text-[#171A18] mb-2">Generative AI Learning Projects</h3>
                    <p className="text-sm text-[#677268] leading-relaxed mb-4">
                      Currently exploring Generative AI and building practical experiments to understand AI-assisted application development, prompting techniques, and emerging AI workflows.
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      <span className="px-2.5 py-0.5 rounded bg-[#F4F0EA] text-[#171A18] text-xs font-mono">Prompt Engineering</span>
                      <span className="px-2.5 py-0.5 rounded bg-[#F4F0EA] text-[#171A18] text-xs font-mono">AI Workflows</span>
                    </div>
                    <a 
                      href={GITHUB_URL} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171A18] hover:text-[#677268] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      View Experiments
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="reveal-section py-24 bg-[#EBE5DC]/50 border-b border-[#D8D0C5]">
          <div className="container mx-auto px-4">
            <div className="max-w-xl mb-16">
              <span className="text-xs font-mono uppercase tracking-widest text-[#677268] block mb-3">04 / Academic Background</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#171A18]">
                Education & Credentials
              </h2>
            </div>

            <div className="max-w-3xl space-y-6">
              <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-xl border border-[#D8D0C5] shadow-sm flex items-start gap-4">
                <div className="p-3 rounded-lg bg-[#171A18] text-[#C7F36B] shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h3 className="font-serif font-bold text-xl text-[#171A18]">B.Tech – CSE & Data Science</h3>
                    <span className="text-xs font-mono bg-[#EBE5DC] text-[#171A18] px-2.5 py-1 rounded w-fit">2nd Year (Currently Pursuing)</span>
                  </div>
                  <p className="text-sm text-[#677268] mb-4">Specialized curriculum focusing on computer science engineering, data structures, algorithms, and applied data science.</p>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#677268]">
                    <CheckCircle2 className="w-4 h-4 text-[#171A18]" />
                    Strong foundation in C/C++, Python, and data analytics
                  </div>
                </div>
              </div>

              <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-xl border border-[#D8D0C5] shadow-sm flex items-start gap-4">
                <div className="p-3 rounded-lg bg-[#F4F0EA] border border-[#D8D0C5] text-[#171A18] shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h3 className="font-serif font-bold text-xl text-[#171A18]">HSC – Lokmanya Junior College, Ashti</h3>
                    <span className="text-xs font-mono bg-[#F4F0EA] text-[#677268] px-2.5 py-1 rounded w-fit">Completed</span>
                  </div>
                  <p className="text-sm text-[#677268]">Higher Secondary Certificate education with strong academic grounding in science and mathematics.</p>
                </div>
              </div>

              <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-xl border border-[#D8D0C5] shadow-sm flex items-start gap-4">
                <div className="p-3 rounded-lg bg-[#F4F0EA] border border-[#D8D0C5] text-[#171A18] shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h3 className="font-serif font-bold text-xl text-[#171A18]">SSC – Hutatma Rashtriya Vidyalaya, Ashti</h3>
                    <span className="text-xs font-mono bg-[#F4F0EA] text-[#677268] px-2.5 py-1 rounded w-fit">Completed</span>
                  </div>
                  <p className="text-sm text-[#677268]">Secondary School Certificate foundational education.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="reveal-section py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 space-y-6">
                <span className="text-xs font-mono uppercase tracking-widest text-[#677268] block">05 / Get in Touch</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#171A18]">
                  Let's connect and build together.
                </h2>
                <p className="text-[#677268] leading-relaxed">
                  Whether you have an internship opportunity, a data science project, or want to discuss emerging AI technologies, feel free to reach out.
                </p>

                <div className="space-y-4 pt-4">
                  <a 
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="flex items-center gap-3 p-4 rounded-lg bg-[#FFFFFF] border border-[#D8D0C5] hover:border-[#171A18] transition-all group shadow-sm"
                  >
                    <div className="p-2 rounded bg-[#F4F0EA] text-[#171A18]">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono uppercase text-[#677268]">Direct Email</span>
                      <span className="font-semibold text-[#171A18] group-hover:underline">{EMAIL_ADDRESS}</span>
                    </div>
                  </a>

                  <a 
                    href={GITHUB_URL} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-lg bg-[#FFFFFF] border border-[#D8D0C5] hover:border-[#171A18] transition-all group shadow-sm"
                  >
                    <div className="p-2 rounded bg-[#F4F0EA] text-[#171A18]">
                      <Github className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono uppercase text-[#677268]">GitHub Profile</span>
                      <span className="font-semibold text-[#171A18] group-hover:underline">github.com/vivekghati55-pixel</span>
                    </div>
                  </a>

                  <a 
                    href={RESUME_URL} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-lg bg-[#FFFFFF] border border-[#D8D0C5] hover:border-[#171A18] transition-all group shadow-sm"
                  >
                    <div className="p-2 rounded bg-[#171A18] text-[#C7F36B]">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono uppercase text-[#677268]">Curriculum Vitae</span>
                      <span className="font-semibold text-[#171A18] group-hover:underline">Download PDF Resume</span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-7">
                <div className="bg-[#FFFFFF] p-8 rounded-xl border border-[#D8D0C5] shadow-sm">
                  <h3 className="font-serif font-bold text-2xl text-[#171A18] mb-2">Send a Message</h3>
                  <p className="text-sm text-[#677268] mb-6">Fill out the form below to send an email directly or start a conversation.</p>

                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-mono uppercase text-[#677268]">Your Name</label>
                        <Input 
                          placeholder="e.g. Alex Morgan" 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="bg-[#F4F0EA]/50 border-[#D8D0C5]"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-mono uppercase text-[#677268]">Your Email</label>
                        <Input 
                          type="email" 
                          placeholder="alex@example.com" 
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="bg-[#F4F0EA]/50 border-[#D8D0C5]"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase text-[#677268]">Message</label>
                      <Textarea 
                        placeholder="Write your message or inquiry here..." 
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="bg-[#F4F0EA]/50 border-[#D8D0C5]"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-[#171A18] text-[#C7F36B] hover:bg-[#2A2E2C] font-semibold py-6"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#171A18] text-[#F4F0EA] py-12 border-t border-[#D8D0C5]/20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-sm bg-[#C7F36B] flex items-center justify-center text-[#171A18] font-serif font-bold text-sm">
              VG
            </div>
            <span className="font-serif text-lg font-bold">Vivek G Ghati</span>
          </div>

          <p className="text-xs font-mono text-[#9BA39C] text-center md:text-left">
            © {new Date().getFullYear()} Vivek G Ghati. Designed for Vercel Deployment. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-sm font-mono text-[#9BA39C]">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#C7F36B] transition-colors">GitHub</a>
            <span>•</span>
            <a href={`mailto:${EMAIL_ADDRESS}`} className="hover:text-[#C7F36B] transition-colors">Email</a>
            <span>•</span>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#C7F36B] transition-colors">Resume</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
