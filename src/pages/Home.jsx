import { ContentLayout } from "@/components/layout/content-layout";
import HeroSection from "@/components/home/HeroSection";
import StarsCanvas from "@/components/home/StarsCanvas";
import Overview from "@/components/home/Overview";
import Projects from "@/components/home/Projects";
import Skills from "@/components/home/Skills";

export default function Home() {
    return (
        <ContentLayout pathname="Home">
            <div className={"relative z-0"}>
                <HeroSection />
                <StarsCanvas />
            </div>
            <Overview />
            <Projects />
            <Skills />
        </ContentLayout>
    );
}
