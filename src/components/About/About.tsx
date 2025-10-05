import AboutHero from "./AboutHero";
import LandingSection from "./LandingSection";
import TeamSection from "./TeamSection";

export default function About() {
    return (
        <main className="min-h-screen bg-[#0b0216] font-sans">
            <LandingSection/>
            <AboutHero />
            <TeamSection />
        </main>
    );
}