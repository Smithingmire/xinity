import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { AboutChallenge } from "@/components/AboutChallenge";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { UpcomingHackathons } from "@/components/UpcomingHackathons";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { TeamMatcher } from "@/components/TeamMatcher";
import { AIIdeaGenerator } from "@/components/AIIdeaGenerator";
import { RegistrationForm } from "@/components/RegistrationForm";
import { FinalCTA } from "@/components/FinalCTA";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col font-sans bg-[#050810] text-white selection:bg-[#B66DFF] selection:text-white">
      <Navbar />
      <Hero />
      <Stats />
      <AboutChallenge />
      <Features />
      <HowItWorks />
      <TeamMatcher />
      <AIIdeaGenerator />
      <UpcomingHackathons />
      <ProjectShowcase />
      <RegistrationForm />
      <FinalCTA />
      
      <footer className="w-full py-10 text-center border-t border-white/5 bg-[#050810] mt-auto">
        <p className="text-zinc-500 text-sm font-medium">© 2026 Xinity Hackathon Community. All rights reserved.</p>
        <div className="mt-2 text-xs text-[#00FFFF]/30">Powered by Xinity Hub Technologies</div>
      </footer>
    </main>
  );
}
