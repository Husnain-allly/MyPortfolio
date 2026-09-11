import TypingAnimator from 'react-typing-animator';
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CvButton } from "@/components/cv-button";
import { profile } from "@/data/profile";

export default function HeroSection() {
    return (
        <>
            {/* Hero */}
            <div className="relative overflow-hidden">
                <div className="relative z-10">
                    <div className="container py-5 lg:py-16">
                        <div className="max-w-2xl text-center mx-auto">
                            <img
                                src={profile.photo}
                                alt={profile.name}
                                className="mx-auto mb-6 h-36 w-36 lg:h-44 lg:w-44 rounded-full object-cover border-4 border-sky-500/70 shadow-lg shadow-sky-500/20 animate-float"
                            />
                            <p className="">Hello I am</p>
                            {/* Title */}
                            <div className="mt-5 max-w-2xl">
                                <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
                                    {profile.name}
                                </h1>
                            </div>
                            <TypingAnimator
                                textArray={profile.roles}
                                cursorColor="#333"
                                textColor="#555"
                                fontSize="24px"
                                loop
                                typingSpeed={60}
                                delaySpeed={200}
                                backspace
                                height="60px"
                                style={{fontFamily: "Helvetica" , fontWeight: "bold", marginTop: "10px"}}
                            />
                            {/* End Title */}
                            <div className="mt-5 max-w-3xl">
                                <p className="text-xl text-muted-foreground">
                                    {profile.heroIntro}
                                </p>
                            </div>
                            <div className="mt-8 flex flex-wrap justify-center gap-3">
                                <CvButton />
                                <Button variant="outline" asChild>
                                    <Link to="/contact">Contact me</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* End Hero */}
        </>
    );
}
