"use client";
import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail, Twitter } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { SkillBadge } from "@/components/skill-badge";
import { Timeline } from "@/components/timeline";
import { ContactForm } from "@/components/contact-form";
import { CreativeHero } from "@/components/creative-hero";
import { FloatingNav } from "@/components/floating-nav";
import { MouseFollower } from "@/components/mouse-follower";
import { ScrollProgress } from "@/components/scroll-progress";
import { SectionHeading } from "@/components/section-heading";
import { GlassmorphicCard } from "@/components/glassmorphic-card";
import { downloadFile } from "@/lib/utils";
import { fetchPortfolioData, PortfolioData } from "@/lib/api";

export default function Portfolio() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  console.log(portfolioData);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPortfolioData = async () => {
      try {
        console.log('🔄 Fetching portfolio data from API...');
        const data = await fetchPortfolioData();
        console.log('✅ API data received:', data);
        console.log('📊 Experiences count:', data.experiences?.length);
        console.log('🎯 Skills count:', data.skills?.length);
        console.log('🚀 Projects count:', data.projects?.length);
        setPortfolioData(data);
      } catch (err) {
        console.error('❌ Error loading portfolio data:', err);
        setError('Failed to load portfolio data');
      } finally {
        setLoading(false);
      }
    };

    loadPortfolioData();
  }, []);
  // Smooth scroll function
  const smoothScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      });
    }
  };
    const handleDownload = () => {
    downloadFile("/Musharraf-resume.pdf", "Musharraf-Resume.pdf");
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-zinc-900 via-zinc-900 to-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-500 mx-auto"></div>
          <p className="mt-4 text-xl">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error && false) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-zinc-900 via-zinc-900 to-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-red-400 mb-4">{error}</p>
          <p className="text-zinc-400">Please try refreshing the page</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 via-zinc-900 to-black text-white overflow-hidden">
      <MouseFollower />
      <ScrollProgress />
      <FloatingNav />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="hidden md:inline-block">
              <div className="relative px-3 py-1 text-sm font-medium rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4">
                <span className="relative z-10 ">
                  Software Engineer & Creative Developer
                </span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 animate-pulse"></span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="block">Hi, I'm</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                {portfolioData?.about_me?.name || "Mohammad Musharraf"}
              </span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-[600px]">
              {portfolioData?.about_me?.bio?.split('\n')[0] || "Transforming ideas into elegant, high-performance web experiences — one line of code at a time."}
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                className="relative overflow-hidden group bg-gradient-to-r from-purple-500 to-pink-500 border-0"
                onClick={() => smoothScrollToSection("projects")}
              >
                <span className="relative z-10 flex items-center">
                  View Projects{" "}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
              </Button>
              <Button
                variant="outline"
                className="border-zinc-700 text-[#ec4899] hover:text-[#c43c80] hover:border-zinc-500"
                onClick={() => smoothScrollToSection("contact")}
              >
                Contact Me
              </Button>
            </div>
            <div className="flex gap-4 pt-4">
              <Link
                href={portfolioData?.contact?.gitHub || "https://github.com/Musharraf012"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </Button>
              </Link>
              <Link
                href={portfolioData?.contact?.linkedIn || "https://www.linkedin.com/in/musharraf-kapadwala-31808420b/"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Button>
              </Link>
              <Link href={`mailto:${portfolioData?.contact?.email || "mkapadwala87@gmail.com"}`}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <Mail className="h-5 w-5" />
                  <span className="sr-only">Email</span>
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <CreativeHero />
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center items-start p-1">
            <div className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/3 left-1/3 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading
            title="About Me"
            subtitle="My background and journey"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-16">
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-xl opacity-70"></div>
              <div className="relative aspect-square rounded-xl overflow-hidden border border-zinc-800">
                <img
                  src="/portfolio1.webp?height=600&width=600"
                  alt="Mohammad Musharraf"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full p-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <GlassmorphicCard>
                {portfolioData?.about_me?.bio ? (
                  portfolioData.about_me.bio.split('\n').map((paragraph, index) => (
                    <p key={index} className="text-lg text-zinc-300 mt-4 first:mt-0">
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <>
                    <p className="text-lg text-zinc-300">
                      Creative, detail‑oriented frontend developer crafting interactive, high‑performance web experiences. Specializing in React, Next.js, Tailwind CSS, and TypeScript, with hands‑on expertise in backend technologies like Node.js and MongoDB.
                    </p>
                    <p className="text-lg text-zinc-300 mt-4">
                      Focused on building intuitive, accessible, and user‑centric digital products, while constantly exploring emerging technologies and trends to stay ahead in the ever‑evolving web landscape.
                    </p>
                  </>
                )}

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">Name</div>
                    <div className="font-medium">{portfolioData?.about_me?.name || "Mohammad Musharraf"}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">Email</div>
                    <div className="font-medium break-words whitespace-normal">
                      {portfolioData?.contact?.email || "mkapadwala87@gmail.com"}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">Location</div>
                    <div className="font-medium">{portfolioData?.about_me?.location || "Vadodara"}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-zinc-500">Availability</div>
                    <div className="font-medium text-green-500">
                      Open to opportunities
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Button className="bg-zinc-800 hover:bg-zinc-700 text-white" onClick={handleDownload}>
                    Download Resume
                  </Button>
                </div>
              </GlassmorphicCard>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading
            title="My Skills"
            subtitle="Technologies I work with"
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-16">
            {portfolioData?.skills?.map((skill) => (
              <SkillBadge key={skill.id} name={skill.name} level={skill.percentageLevel} />
            )) || (
              <>
                <SkillBadge name="JavaScript" level={90} />
                <SkillBadge name="TypeScript" level={85} />
                <SkillBadge name="React" level={95} />
                <SkillBadge name="Next.js" level={90} />
                <SkillBadge name="Node.js" level={75} />
                <SkillBadge name="HTML/CSS" level={95} />
                <SkillBadge name="Tailwind CSS" level={90} />
                <SkillBadge name="Rest APIs" level={90} />
                <SkillBadge name="MongoDB" level={70} />
                <SkillBadge name="Express" level={75} />
                <SkillBadge name="Azure" level={60} />
                <SkillBadge name="Git" level={85} />
                <SkillBadge name="SQL" level={70} />
                <SkillBadge name="Firebase" level={70} />
                <SkillBadge name="Stripe" level={70} />
                <SkillBadge name="WhatsApp API" level={70} />
              </>
            )}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading
            title="Featured Projects"
            subtitle="Some of my recent work"
          />

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {portfolioData?.projects?.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                tags={project.techStack}
                image="/placeholder.svg?height=400&width=600"
                demoUrl={project.liveDemoLink || "#"}
                repoUrl="https://github.com"
              />
            )) || (
              <>
                <ProjectCard
                  title="WhatsApp Automation SaaS"
                  description="Multi-tenant WhatsApp automation platform with campaign workflows, contact management and AI-assisted replies."
                  tags={[
                    "React.js",
                    "Redux",
                    "Redux-Saga",
                    "Tailwind CSS",
                    "Stripe",
                    "Firebase",
                    "WhatsApp API",
                    "Node.js",
                    "Azure",
                    "AI Chatbot",
                  ]}
                  image="/placeholder.svg?height=400&width=600"
                  demoUrl="#"
                  repoUrl="https://github.com"
                />

                <ProjectCard
                  title="HR Policy Chatbot (RAG)"
                  description="Retrieval-augmented chatbot that answers HR policy questions from company documents with source-grounded responses."
                  tags={["Python", "RAG", "LLMs", "Vector Search"]}
                  image="/placeholder.svg?height=400&width=600"
                  demoUrl="#"
                  repoUrl="https://github.com"
                />

                <ProjectCard
                  title="Production Web Applications"
                  description="Production web applications including point-of-sale workflows and Stripe payment integration."
                  tags={[
                    "React.js",
                    "Redux",
                    "Tailwind CSS",
                    "Stripe",
                    "TypeScript",
                  ]}
                  image="/placeholder.svg?height=400&width=600"
                  demoUrl="#"
                  repoUrl="https://github.com"
                />
              </>
            )}
</div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading
            title="Work Experience"
            subtitle="My professional journey"
          />

          <div className="mt-16">
            <Timeline experiences={portfolioData?.experiences} />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        <div className="container relative z-10">
          <SectionHeading title="Get In Touch" subtitle="Let's work together" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-16">
            <GlassmorphicCard>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Mail className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500">Email</div>
                    <div className="font-medium">{portfolioData?.contact?.email || "mkapadwala87@gmail.com"}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Linkedin className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500">LinkedIn</div>
                    <div className="font-medium">
                      {portfolioData?.contact?.linkedIn || "https://www.linkedin.com/in/musharraf-kapadwala-31808420b/"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Github className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <div className="text-sm text-zinc-500">GitHub</div>
                    <div className="font-medium">
                      {portfolioData?.contact?.gitHub || "https://github.com/Musharraf012"}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-zinc-800">
                <h4 className="text-lg font-medium mb-4">Current Status</h4>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <span>
                    {/* Available for freelance work and full-time opportunities */}
                    Available for full-time opportunities
                  </span>
                </div>
              </div>
            </GlassmorphicCard>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            {/* <Link href="/" className="font-bold text-xl">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                Shine
              </span>
              <span className="text-white">KKA</span>
            </Link> */}
            <p className="text-sm text-zinc-500 mt-2">
              © {new Date().getFullYear()} {portfolioData?.about_me?.name || "Mohammad Musharraf"}. All rights
              reserved.
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              href={portfolioData?.contact?.gitHub || "https://github.com/Musharraf012"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Button>
            </Link>
            <Link
              href={portfolioData?.contact?.linkedIn || "https://www.linkedin.com/in/musharraf-kapadwala-31808420b/"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Button>
            </Link>
            <Link href={`mailto:${portfolioData?.contact?.email || "mkapadwala87@gmail.com"}`}>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </Button>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
