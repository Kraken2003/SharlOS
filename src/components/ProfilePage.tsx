import { useState } from "react";
import {
  Atom,
  Boxes,
  Brain,
  Briefcase,
  Cloud,
  Code,
  Code2,
  Cpu,
  Flame,
  Gamepad2,
  Github,
  Globe2,
  GraduationCap,
  Hexagon,
  Linkedin,
  Mail,
  MapPin,
  Music,
  Network,
  Terminal,
  Wrench,
  Zap,
} from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import IPOD from "./IPOD";
import TetrisGame from "./games/TetrisGame";
import PongGame from "./games/PongGame";
import SpaceInvadersGame from "./games/SpaceInvadersGame";
import { Globe } from "./Globe";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";


export function ProfilePage() {
  const navigate = useNavigate();
  const [activeGame, setActiveGame] = useState<string | null>(null);

  const techStack = [
    { name: "Python", icon: Code2 },
    { name: "PyTorch", icon: Flame },
    { name: "TypeScript", icon: Code },
    { name: "React", icon: Atom },
    { name: "Next.js", icon: Hexagon },
    { name: "Docker", icon: Boxes },
    { name: "GCP", icon: Cloud },
    { name: "LLMs", icon: Brain },
    { name: "Kubernetes", icon: Network },
    { name: "Rust", icon: Cpu },
    { name: "Bun", icon: Wrench },
  ];

  const capabilities = [
    { skill: "Team Leadership", level: 90 },
    { skill: "AI/ML Engineering", level: 95 },
    { skill: "Full Stack Development", level: 92 },
    { skill: "Cloud Architecture", level: 88 },
    { skill: "System Design", level: 87 },
    { skill: "DevOps & CI/CD", level: 82 },
    { skill: "Data Engineering", level: 78 },
    { skill: "Technical Writing", level: 85 },
  ];

  const predictions = [
    {
      title: "AGI Timeline",
      description: "AGI within 5 years. Compute scaling laws hold true. Recursive self-improvement will begin once models can reliably write and debug their own training code.",
      confidence: 85,
      date: "2029"
    },
    {
      title: "Dev Tools Evolution",
      description: "AI Agents will write 60% of boilerplate code. IDE copilots will evolve into autonomous engineers that handle entire feature branches.",
      confidence: 90,
      date: "2026"
    },
    {
      title: "Compute at Edge",
      description: "Local inference will surpass cloud for privacy-first apps. Hardware accelerators in every device will make cloud API calls the exception rather than the rule.",
      confidence: 75,
      date: "2027"
    }
  ];

  const timeline = [
    {
      role: "Co-Founder",
      company: "SyntX by OrangeCat",
      period: "July 2024 - Present",
      description: "Architecting the future of AI-powered development tools from New Delhi. Building sovereign AI for India. Leading a team building the next generation of coding assistants that understand 120+ languages natively.",
      type: "work"
    },
    {
      role: "AI Engineer (Freelance)",
      company: "Gauge Advertising",
      period: "April 2024 - June 2024",
      description: "Automated ad banner resizing, achieving 50-70% time reduction using Python & Docker. Built end-to-end pipelines for creative asset generation and optimization.",
      type: "work"
    },
    {
      role: "AI Intern",
      company: "Olive Gaea",
      period: "June 2024 - Aug 2024",
      description: "Developed LLM-powered invoice processing system increasing capacity by 25x. Integrated OCR with large language models for automated data extraction and validation.",
      type: "work"
    },
    {
      role: "Logistics Head",
      company: "Society of Robotics, DTU",
      period: "Jan 2021 - Feb 2024",
      description: "Organized massive techfests and robotics tournaments. Managed logistics for events with 2000+ participants across multiple venues.",
      type: "volunteering"
    }
  ];

  return (
    <div className="h-screen bg-background text-foreground relative overflow-hidden flex flex-col">
      <div className="w-full relative z-10 flex-1 flex min-h-0">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] w-full h-full">
          {/* Sidebar / Profile Summary */}
          <div className="bg-card border-r border-primary/10 flex flex-col overflow-y-auto shrink-0 z-20">
            <div className="h-32 bg-gradient-to-br from-primary/80 to-emerald-900 relative flex-shrink-0">
               <Badge className="absolute top-4 right-4 bg-emerald-500/80 hover:bg-emerald-500 text-white border-none animate-pulse">
                  ONLINE
               </Badge>
            </div>
            <div className="relative flex justify-center flex-shrink-0">
              <Avatar className="w-28 h-28 border-4 border-background absolute -top-14 shadow-xl">
                  <AvatarImage src="/morpheus.png" />
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">PC</AvatarFallback>
              </Avatar>
            </div>
            <div className="pt-16 text-center px-4 space-y-3 flex-shrink-0">
              <div>
                <h1 className="text-xl font-bold text-primary tracking-tight">Prithvi Singh Chohan</h1>
                <p className="text-muted-foreground font-mono text-xs mt-1">&lt;&gt; Co-Founder @ SyntX</p>
              </div>
              
              <div className="flex justify-center gap-3">
                 <a href="#" className="p-1.5 hover:bg-primary/10 transition-colors text-primary/80 hover:text-primary"><Linkedin size={18} /></a>
                 <a href="#" className="p-1.5 hover:bg-primary/10 transition-colors text-primary/80 hover:text-primary"><Github size={18} /></a>
                 <a href="mailto:prithvi@orangecat.ai" className="p-1.5 hover:bg-primary/10 transition-colors text-primary/80 hover:text-primary"><Mail size={18} /></a>
              </div>
            </div>

            <Separator className="bg-primary/10 mx-4 my-3 flex-shrink-0" />

            <div className="space-y-2.5 text-sm px-5 flex-shrink-0">
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin size={14} className="text-primary/70 flex-shrink-0"/> New Delhi, India
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Briefcase size={14} className="text-primary/70 flex-shrink-0"/> Building AI Agents
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <GraduationCap size={14} className="text-primary/70 flex-shrink-0"/> Since 2003
              </div>
              <div className="flex items-center gap-3 text-muted-foreground font-mono text-xs">
                 <Code size={14} className="text-primary/70 flex-shrink-0"/> ID: 0xFF6B35
              </div>
               <div className="flex items-center gap-3 text-muted-foreground font-mono text-xs">
                 <Cpu size={14} className="text-primary/70 flex-shrink-0"/> CLEARANCE: FOUNDER
              </div>
            </div>

            <Separator className="bg-primary/10 mx-4 my-3 flex-shrink-0" />

            {/* Biometrics */}
            <div className="px-4 flex-shrink-0">
              <h3 className="text-xs font-mono uppercase text-muted-foreground tracking-wider mb-3">Biometrics</h3>
              <div className="space-y-3">
                 <div className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span>Caffeine Level</span>
                      <span className="text-primary">70%</span>
                    </div>
                    <Progress value={70} className="h-1.5" />
                 </div>
                 <div className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span>Neural Link</span>
                      <span className="text-primary">85%</span>
                    </div>
                    <Progress value={85} className="h-1.5" />
                 </div>
                 <div className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span>Sleep Deprivation</span>
                      <span className="text-primary">40%</span>
                    </div>
                    <Progress value={40} className="h-1.5 bg-secondary" indicatorClassName="bg-yellow-500" />
                 </div>
              </div>
            </div>

            <Separator className="bg-primary/10 mx-4 my-3 flex-shrink-0" />

            {/* Navigation & Games - Filling remaining space */}
            <div className="px-4 pb-4 flex-1 flex flex-col min-h-0">
              <h3 className="text-[11px] font-mono uppercase text-muted-foreground tracking-wider mb-2.5 flex-shrink-0">Navigation & Games</h3>
              
              <div className="flex flex-col gap-1.5 flex-1 min-h-0">
                <Button 
                    variant="outline" 
                    className="w-full justify-start gap-2 border-primary/30 hover:bg-primary/10 group h-10 flex-shrink-0 text-[11px]"
                    onClick={() => navigate({ to: '/cli' })}
                >
                    <Terminal className="w-3.5 h-3.5 text-primary group-hover:text-primary/80 flex-shrink-0" />
                    <span className="font-mono text-[10px]">INITIALIZE CLI</span>
                </Button>

                <div className="flex-1 flex flex-col gap-1.5 min-h-0">
                    <Button 
                    variant="outline" 
                    className="w-full justify-start gap-3 border-primary/30 hover:bg-primary/10 group h-12 flex-shrink-0 text-[11px]"
                    onClick={() => setActiveGame('tetris')}
                    >
                    <div className="p-2 bg-primary/10 rounded-md group-hover:bg-primary/20 transition-colors flex-shrink-0">
                        <Gamepad2 className="w-4 h-4 text-primary group-hover:text-primary/80 transition-colors" />
                    </div>
                    <div className="flex flex-col items-start gap-0.5">
                        <span className="font-mono text-[11px] font-bold tracking-wider">TETRIS</span>
                        <span className="font-mono text-[8px] text-muted-foreground">Classic Stack</span>
                    </div>
                    </Button>
                    
                    <Button 
                    variant="outline" 
                    className="w-full justify-start gap-3 border-primary/30 hover:bg-primary/10 group h-12 flex-shrink-0 text-[11px]"
                    onClick={() => setActiveGame('pong')}
                    >
                    <div className="p-2 bg-primary/10 rounded-md group-hover:bg-primary/20 transition-colors flex-shrink-0">
                        <Gamepad2 className="w-4 h-4 text-primary group-hover:text-primary/80 transition-colors" />
                    </div>
                    <div className="flex flex-col items-start gap-0.5">
                        <span className="font-mono text-[11px] font-bold tracking-wider">PONG</span>
                        <span className="font-mono text-[8px] text-muted-foreground">Retro Tennis</span>
                    </div>
                    </Button>

                    <Button 
                    variant="outline" 
                    className="w-full justify-start gap-3 border-primary/30 hover:bg-primary/10 group h-12 flex-shrink-0 text-[11px]"
                    onClick={() => setActiveGame('space-invaders')}
                    >
                    <div className="p-2 bg-primary/10 rounded-md group-hover:bg-primary/20 transition-colors flex-shrink-0">
                        <Gamepad2 className="w-4 h-4 text-primary group-hover:text-primary/80 transition-colors" />
                    </div>
                    <div className="flex flex-col items-start gap-0.5">
                        <span className="font-mono text-[11px] font-bold tracking-wider">SPACE INVADERS</span>
                        <span className="font-mono text-[8px] text-muted-foreground">Defend Earth</span>
                    </div>
                    </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="min-w-0 flex flex-col bg-background h-full overflow-hidden">
            <Tabs defaultValue="overview" className="w-full flex-1 flex flex-col min-h-0">
              <TabsList className="w-full justify-start h-auto p-0 bg-card/50 border-b border-primary/10 flex-shrink-0 overflow-x-auto z-10 hidden-scrollbar">
                <TabsTrigger value="overview" className="px-5 py-3 text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-primary font-mono uppercase tracking-wider">Overview</TabsTrigger>
                <TabsTrigger value="timeline" className="px-5 py-3 text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-primary font-mono uppercase tracking-wider">Timeline</TabsTrigger>
                <TabsTrigger value="skills" className="px-5 py-3 text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-primary font-mono uppercase tracking-wider">Skills</TabsTrigger>
                <TabsTrigger value="predictions" className="px-5 py-3 text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-primary font-mono uppercase tracking-wider">Predictions</TabsTrigger>
                <TabsTrigger value="tech-arsenal" className="px-5 py-3 text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-primary font-mono uppercase tracking-wider">
                  <Wrench className="w-3 h-3 mr-1.5" />Tech Arsenal
                </TabsTrigger>
                <TabsTrigger value="ipod" className="px-5 py-3 text-xs data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-primary font-mono uppercase tracking-wider">
                  <Music className="w-3 h-3 mr-1.5" />IPOD
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-0 flex-1 flex flex-col animate-in fade-in-50 duration-500 overflow-y-auto w-full h-full data-[state=inactive]:hidden">
                {/* Neural Interface / Intro */}
                <div className="border-b border-primary/10 bg-primary/5 relative overflow-hidden flex-shrink-0">
                    <div className="absolute top-0 right-0 p-4 opacity-50">
                        <Zap className="w-24 h-24 text-primary/10 rotate-12" />
                    </div>
                    <div className="p-6 relative z-10">
                        <div className="flex items-center gap-2 mb-3 text-primary font-mono text-sm uppercase tracking-wider">
                             <span className="animate-pulse">⚡</span> Neural Interface Initialized
                        </div>
                        <p className="text-base leading-relaxed text-muted-foreground font-light mb-3">
                            Welcome, choom. You've jacked into my neural net. I'm <span className="text-foreground font-medium">Prithvi Singh Chohan</span>, Co-Founder of SyntX by OrangeCat. I architect the future of AI-powered development from New Delhi, India. Born in the age of deep learning, raised on Python and PyTorch.
                        </p>
                        <p className="text-muted-foreground font-light">
                            My mission: <span className="text-foreground font-medium">Sovereign AI for India</span>. Making coding accessible in 120+ languages and deploying AI agents that understand code like senior engineers.
                        </p>
                    </div>
                </div>

                {/* Globe Section - fills remaining space */}
                <div className="flex-1 bg-card/30 relative min-h-[500px]">
                    <div className="absolute top-4 left-6 z-20 pointer-events-none">
                        <div className="flex items-center gap-2 text-primary font-mono text-xs">
                            <Globe2 className="w-4 h-4" /> Global_Presence
                        </div>
                        <div className="text-[10px] text-muted-foreground pl-6">New Delhi, India</div>
                    </div>
                    {/* Scan lines overlay for aesthetic */}
                    <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.03]" style={{
                      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)',
                    }} />
                    <Globe className="absolute inset-0" />
                </div>
              </TabsContent>

              <TabsContent value="timeline" className="mt-0 flex-1 animate-in fade-in-50 duration-500 overflow-y-auto w-full h-full data-[state=inactive]:hidden">
                <div className="flex flex-col min-h-full">
                  {timeline.map((item, index) => (
                    <div key={index} className="border-l-4 border-l-primary border-b border-b-primary/10 bg-accent/20 hover:bg-accent/30 transition-colors p-6 flex-1 flex flex-col justify-center min-h-[160px]">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                            <h3 className="text-lg font-bold text-foreground leading-tight">{item.role}</h3>
                            <Badge variant="outline" className="w-fit font-mono text-xs flex-shrink-0">{item.period}</Badge>
                        </div>
                        <div className="text-primary font-medium mb-2 text-sm">{item.company}</div>
                        <p className="text-sm text-muted-foreground leading-relaxed overflow-hidden">{item.description}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="skills" className="mt-0 flex-1 animate-in fade-in-50 duration-500 overflow-y-auto w-full h-full data-[state=inactive]:hidden">
                <div className="min-h-full flex flex-col">
                  <div className="p-6 border-b border-primary/10 bg-primary/5 flex-shrink-0">
                    <h2 className="text-xl font-bold mb-1">Neural Capabilities</h2>
                    <p className="text-muted-foreground text-sm">Quantified skill proficiency levels across all neural subsystems</p>
                  </div>
                  <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 auto-rows-max overflow-visible">
                    {capabilities.map((cap, index) => (
                      <div
                        key={index}
                        className="group relative overflow-hidden rounded-lg border border-primary/20 bg-card hover:border-primary/50 transition-all duration-300 aspect-[4/3] flex flex-col items-center justify-center p-2.5 text-center cursor-default"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative z-10 flex flex-col items-center gap-2.5 h-full justify-between w-full px-1">
                          <div className="w-full flex-shrink-0">
                            <div className="p-1.5 bg-primary/10 rounded-md group-hover:bg-primary/20 transition-colors inline-block mx-auto">
                              <Zap className="w-4 h-4 text-primary" />
                            </div>
                          </div>
                          <div className="flex-1 flex flex-col items-center justify-center gap-1 w-full min-h-0">
                            <span className="text-xl font-bold text-primary tabular-nums leading-tight text-nowrap">
                              {cap.level}%
                            </span>
                            <h3 className="text-[9px] font-semibold group-hover:text-primary transition-colors leading-tight tracking-wider uppercase text-nowrap">
                              {cap.skill}
                            </h3>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="predictions" className="mt-0 flex-1 animate-in fade-in-50 duration-500 overflow-y-auto w-full h-full data-[state=inactive]:hidden">
                <div className="min-h-full p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
                  {predictions.map((pred, index) => (
                    <div key={index} className="group relative overflow-hidden rounded-xl border border-primary/20 bg-card hover:border-primary/50 transition-all duration-300 flex flex-col h-full">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="flex-1 flex flex-col relative z-10 overflow-hidden">
                            {/* Elongated gradient header purely decorative */}
                            <div className="h-48 sm:h-56 md:h-64 bg-gradient-to-br from-primary/20 to-secondary/25 relative overflow-hidden flex-shrink-0">
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-25" />
                            </div>

                            {/* Main content on black card background */}
                            <div className="p-5 flex-1 flex flex-col overflow-hidden">
                                <div className="flex flex-wrap gap-2 justify-between items-start mb-3">
                                    <Badge variant="secondary" className="font-mono text-xs flex-shrink-0">
                                      {pred.date}
                                    </Badge>
                                    <span className="text-xs font-mono font-bold text-primary-foreground/80 bg-primary/20 px-2 py-1 rounded flex-shrink-0">
                                      {pred.confidence}% CONF
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors leading-tight">{pred.title}</h3>
                                <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1 overflow-hidden">
                                  {pred.description}
                                </p>
                            </div>

                            {/* Probability Bar Footer on root card background */}
                            <div className="px-5 pb-4 pt-0 flex-shrink-0">
                              <div className="space-y-2">
                                <div className="flex justify-between text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                                    <span>Probability</span>
                                    <span>{pred.confidence}%</span>
                                </div>
                                <Progress value={pred.confidence} className="h-1" />
                              </div>
                            </div>
                        </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="tech-arsenal" className="mt-0 flex-1 animate-in fade-in-50 duration-500 overflow-y-auto w-full h-full data-[state=inactive]:hidden">
                <div className="min-h-full flex flex-col">
                  <div className="p-6 border-b border-primary/10 bg-primary/5 flex-shrink-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Cpu className="w-5 h-5 text-primary" />
                      <h2 className="text-xl font-bold">Tech Arsenal</h2>
                    </div>
                    <p className="text-muted-foreground text-sm">Core technologies and frameworks in the neural stack</p>
                  </div>
                  <div className="flex-1 p-6 overflow-visible">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 auto-rows-max">
                      {techStack.map(({ name, icon: Icon }) => (
                        <div 
                          key={name} 
                          className="group relative overflow-hidden rounded-lg border border-primary/20 bg-card hover:border-primary/50 transition-all duration-300 aspect-[4/3] flex flex-col items-center justify-center p-2.5 text-center cursor-default"
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <div className="relative z-10 flex flex-col items-center gap-2.5 h-full justify-center w-full">
                             <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                                <Icon className="w-4 h-4" />
                             </div>
                             <span className="font-mono text-[10px] font-medium text-muted-foreground group-hover:text-primary transition-colors tracking-wide leading-tight text-nowrap px-1">
                               {name}
                             </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="ipod" className="mt-0 flex-1 animate-in fade-in-50 duration-500 overflow-hidden flex flex-col w-full h-full data-[state=inactive]:hidden">
                  <IPOD className="border-0 w-full h-full" />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
      
      {/* Game Modals */}
      {activeGame === 'tetris' && <TetrisGame onClose={() => setActiveGame(null)} />}
      {activeGame === 'pong' && <PongGame onClose={() => setActiveGame(null)} />}
      {activeGame === 'space-invaders' && <SpaceInvadersGame onClose={() => setActiveGame(null)} />}
    </div>
  );
}
