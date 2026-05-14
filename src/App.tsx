import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  Cpu, 
  Cloud, 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  ChevronRight, 
  Award, 
  GraduationCap,
  Layout,
  Server,
  Workflow
} from 'lucide-react';

const TypingEffect = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 75 : 150);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <span className="text-terminal-cyan">
      {words[index].substring(0, subIndex)}
      <span className="blink">|</span>
    </span>
  );
};

const Section = ({ id, title, children, className = "" }: { id: string, title?: string, children: React.ReactNode, className?: string }) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    className={`terminal-section ${className}`}
  >
    {title && (
      <h2 className="section-title">
        <span className="opacity-40">{id === 'about' ? '[01]' : id === 'edu' ? '[02]' : id === 'projects' ? '[03]' : id === 'skills' ? '[04]' : '[05]'}</span> .{title}
      </h2>
    )}
    {children}
  </motion.section>
);

const SkillBadge = ({ name, category }: { name: string, category: string }) => (
  <div className="flex flex-col gap-0.5 p-2 border border-terminal-border bg-black/40 group hover:border-terminal-cyan transition-colors">
    <span className="text-[8px] uppercase opacity-40 group-hover:opacity-100 transition-opacity font-bold">{category}</span>
    <span className="text-[10px] font-black text-terminal-green group-hover:text-terminal-cyan">{name}</span>
  </div>
);

const ProjectCard = ({ title, status, bullets, tags, isWide = false }: { title: string, status: string, bullets: string[], tags: string[], isWide?: boolean }) => (
  <div className={`terminal-section flex flex-col ${isWide ? 'md:col-span-2' : ''} group p-3`}>
    <div className="flex justify-between items-start mb-2">
      <h3 className="text-xs font-black text-white uppercase group-hover:text-terminal-cyan transition-colors truncate">{title}</h3>
      <span className={`text-[8px] px-1 font-bold ${
        status === 'LIVE' ? 'bg-green-900/30 text-green-400' : 
        status === 'STABLE' ? 'bg-blue-900/30 text-blue-400' : 
        'bg-purple-900/30 text-purple-400'
      }`}>{status}</span>
    </div>
    <div className={`flex-grow ${isWide ? 'md:grid md:grid-cols-2 md:gap-4' : ''}`}>
      <ul className="text-[10px] text-gray-400 space-y-1 mb-3 list-disc pl-4 marker:text-terminal-cyan/50">
        {bullets.map((b, i) => <li key={i}>{b}</li>)}
      </ul>
    </div>
    <div className="mt-auto flex flex-wrap gap-1 pt-2 border-t border-terminal-border/30">
      {tags.map(t => (
        <span key={t} className="text-[8px] border border-terminal-border px-1 text-gray-500 uppercase font-bold group-hover:border-terminal-cyan group-hover:text-terminal-cyan transition-colors">
          {t}
        </span>
      ))}
    </div>
  </div>
);

export default function App() {
  const skills = [
    { name: 'Java', category: 'Language' },
    { name: 'Python', category: 'Language' },
    { name: 'AWS', category: 'Cloud' },
    { name: 'Oracle Cloud', category: 'Cloud' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'Kubernetes', category: 'DevOps' },
    { name: 'Terraform', category: 'IaC' },
    { name: 'Jenkins', category: 'CI/CD' },
    { name: 'Git/GitHub', category: 'Version Control' },
    { name: 'Linux/Bash', category: 'OS' },
  ];

  return (
    <div className="relative min-h-screen p-0 md:p-6 flex flex-col font-mono overflow-x-hidden md:overflow-hidden">
      {/* Scanline Effect */}
      <div className="scanline z-50"></div>
      
      {/* Background Matrix/Grid */}
      <div className="fixed inset-0 matrix-bg pointer-events-none z-0"></div>

      <div className="terminal-window z-10 p-4 shadow-2xl flex-grow">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-terminal-border pb-3 mb-6">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_5px_rgba(239,68,68,0.5)]"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_5px_rgba(234,179,8,0.5)]"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_5px_rgba(34,197,94,0.5)]"></div>
          </div>
          <div className="terminal-header-text hidden sm:block">portfolio_session_v1.0.42</div>
          <div className="status-badge flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse"></span>
            OPEN TO INTERNSHIPS
          </div>
        </div>

        {/* Main Grid Content */}
        <div className="flex-grow grid grid-cols-1 md:grid-cols-12 gap-6 md:overflow-hidden">
          
          {/* Left Column (Identity & Education) */}
          <div className="md:col-span-4 flex flex-col space-y-6 md:overflow-y-auto custom-scrollbar md:pr-2">
            
            {/* Hero / Identity Section */}
            <motion.section 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="terminal-section"
            >
              <h1 className="text-2xl font-black mb-1 leading-none tracking-tighter uppercase whitespace-nowrap">VYBHAV BANDI</h1>
              <p className="text-[9px] text-terminal-cyan mb-4 flex items-center gap-2">
                <ChevronRight className="w-3 h-3" /> whoami --role "DevOps Engineer"
              </p>
              
              <div className="space-y-1 mb-5">
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="text-terminal-green opacity-40">❯</span>
                  <TypingEffect words={['Cloud Infrastructure', 'CI/CD Pipelines', 'Docker & AWS']} />
                </div>
              </div>

              <div className="flex gap-4 pt-3 border-t border-terminal-border/30">
                <a href="https://github.com/vybhavbandi" target="_blank" rel="noopener noreferrer" className="opacity-50 hover:opacity-100 hover:text-terminal-cyan transition-all"><Github className="w-4 h-4" /></a>
                <a href="https://www.linkedin.com/in/vybhav-bandi-002481286/" target="_blank" rel="noopener noreferrer" className="opacity-50 hover:opacity-100 hover:text-terminal-cyan transition-all"><Linkedin className="w-4 h-4" /></a>
              </div>
            </motion.section>

            {/* About Section */}
            <Section id="about" title="bio_metadata">
              <p className="text-[10px] leading-relaxed text-gray-400 font-mono">
                Computer Science undergraduate passionate about bridging development and operations. 
                Focused on building resilient, scalable, and automated cloud systems. 
                Proficient in creating seamless delivery environments using modern automation tools.
              </p>
            </Section>

            {/* Education Section */}
            <Section id="edu" title="edu_history">
              <div className="space-y-4">
                {[
                  { school: "KL UNIVERSITY", degree: "B.Tech in CS", detail: "CGPA: 8.72 / 10.0" },
                  { school: "INTERMEDIATE", degree: "MPC", detail: "Percentage: 88.9%" },
                  { school: "MATRICULATION", degree: "Sec. School", detail: "Percentage: 77.4%" }
                ].map((edu, idx) => (
                  <div key={idx} className="pl-3 border-l-2 border-terminal-border group hover:border-terminal-cyan transition-colors">
                    <div className="text-[10px] font-bold text-white group-hover:text-terminal-cyan">{edu.school}</div>
                    <div className="text-[8px] opacity-70 mb-1">{edu.degree}</div>
                    <div className="text-[8px] text-gray-500 italic">{edu.detail}</div>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          {/* Right Column (Projects, Skills, Certs) */}
          <div className="md:col-span-8 flex flex-col space-y-6 md:overflow-y-auto custom-scrollbar md:pr-2">
            
            {/* Projects Section */}
            <Section id="projects" title="active_deployments">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ProjectCard 
                  title="DevOps Pipeline"
                  status="LIVE"
                  bullets={["Jenkins-based CI/CD flow", "IaC with Terraform", "AWS Cloud deployment"]}
                  tags={["AWS", "JENKINS", "TERRAFORM"]}
                />
                <ProjectCard 
                  title="Library System"
                  status="STABLE"
                  bullets={["Role-based access", "Database scaling", "REST API architecture"]}
                  tags={["NODEJS", "SQL", "DOCKER"]}
                />
                <ProjectCard 
                  title="AI Companion Bot"
                  status="BETA"
                  bullets={["NLP interaction system", "Containerized microservices"]}
                  tags={["PYTHON", "OPENAI", "K8S"]}
                  isWide
                />
              </div>
            </Section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Skills Section */}
              <Section id="skills" title="tech_stack">
                <div className="space-y-3">
                  <div>
                    <div className="text-[8px] text-gray-500 uppercase mb-2">Infrastructure</div>
                    <div className="flex flex-wrap gap-1.5">
                      {['DOCKER', 'JENKINS', 'GIT', 'K8S', 'TERRAFORM'].map(s => (
                        <span key={s} className="text-[9px] bg-terminal-green text-black px-1.5 py-0.5 font-bold">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-[8px] text-gray-500 uppercase mb-2">Cloud Platforms</div>
                    <div className="flex flex-wrap gap-1.5">
                      {['AWS', 'OCI', 'AZURE'].map(s => (
                        <span key={s} className="text-[9px] border border-terminal-cyan text-terminal-cyan px-1.5 py-0.5 font-bold">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </Section>

              {/* Certifications Section */}
              <Section id="certs" title="certificates">
                <ul className="text-[9px] space-y-2">
                  <li className="flex items-center group">
                    <span className="text-terminal-cyan mr-3">✓</span>
                    <span className="text-gray-300">Oracle Cloud Infrastructure</span>
                  </li>
                  <li className="flex items-center group">
                    <span className="text-terminal-cyan mr-3">✓</span>
                    <span className="text-gray-300">Salesforce Associate</span>
                  </li>
                  <li className="flex items-center italic text-gray-600">
                    <span className="mr-3 text-cyan-400 opacity-30">◒</span>
                    <span>AWS Practitioner [WIP]</span>
                  </li>
                </ul>
              </Section>
            </div>
          </div>
        </div>

        {/* Contact Footer Area */}
        <footer className="mt-6 pt-4 border-t border-terminal-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap justify-center sm:justify-start gap-6 text-[10px] font-bold">
            <div className="flex items-center">
              <span className="text-terminal-border mr-2">EMAIL:</span>
              <a href="mailto:vybhavbandi@gmail.com" className="hover:text-white transition-colors">vybhavbandi@gmail.com</a>
            </div>
            <div className="flex items-center border-l sm:border-terminal-border pl-0 sm:pl-6">
              <span className="text-terminal-border mr-2">PHONE:</span>
              <span>+91-8712257459</span>
            </div>
          </div>
          <div className="flex gap-2">
            <a href="https://github.com/vybhavbandi" target="_blank" rel="noopener noreferrer" className="text-[9px] bg-terminal-border px-2 py-1 text-white hover:bg-terminal-cyan hover:text-black cursor-pointer transition-all uppercase tracking-tighter">GITHUB.EXE</a>
            <a href="https://www.linkedin.com/in/vybhav-bandi-002481286/" target="_blank" rel="noopener noreferrer" className="text-[9px] bg-terminal-border px-2 py-1 text-white hover:bg-terminal-cyan hover:text-black cursor-pointer transition-all uppercase tracking-tighter">LINKEDIN.COM</a>
          </div>
        </footer>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #0a0a0a; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1f2937; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #00d4ff; }
      `}} />
    </div>
  );
}
