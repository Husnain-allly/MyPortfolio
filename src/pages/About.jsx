import { MapPin } from "lucide-react";
import { ContentLayout } from "@/components/layout/content-layout";
import { CvButton } from "@/components/cv-button";
import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { education } from "@/data/education";

function AboutMe() {
    return (
        <div className='w-full mt-5 p-4 sm:p-7 flex flex-col text-center'>
            <div className="flex items-center gap-2 justify-center">
                <div className='h-[1px] flex-grow bg-slate-500'></div>
                <h2 className="text-3xl text-center font-bold">About Me</h2>
                <div className='h-[1px] flex-grow bg-slate-500'></div>
            </div>
            <p className="text-gray-500 dark:text-gray-400">Who I am.</p>
            <div>
                <p className="text-lg mt-5">
                    {profile.about}
                </p>
            </div>
        </div>
    )
}

function Timeline() {
    return (
        (<div className="p-4 sm:p-7">
            <div className="text-center mb-8">
                <div className="flex items-center gap-2 justify-center">
                    <div className='h-[1px] w-full bg-slate-500'></div>
                    <h2 className="text-3xl font-bold">Timeline</h2>
                    <div className='h-[1px] w-full bg-slate-500'></div>
                </div>
                <p className="text-gray-500 dark:text-gray-400">A look back at my journey so far.</p>
            </div>
            <div
                className="after:absolute after:inset-y-0 after:w-px after:bg-gray-500/20 relative pl-6 after:left-0 grid gap-10 dark:after:bg-gray-400/20">
                {experience.map((item) => {
                    return (
                        <div className="grid gap-1 text-sm relative" key={`${item.date}-${item.title}`}>
                            <div
                                className="aspect-square w-3 bg-sky-500 rounded-full absolute left-0 translate-x-[-29.5px] z-10 top-1 " />
                            <CardDescription>
                                {item.date}
                                {item.location && <span> · {item.location}</span>}
                            </CardDescription>
                            <CardContent className="mt-4">
                                <CardTitle className="text-xl mb-3">
                                    {item.title}
                                    {item.company && <span className="text-sky-500"> @ {item.company}</span>}
                                </CardTitle>
                                {item.description && (
                                    <CardDescription className="text-[17px]">
                                        {item.description}
                                    </CardDescription>
                                )}
                                {item.points && (
                                    <ul className="mt-3 ml-5 list-disc space-y-2 text-[16px] text-muted-foreground">
                                        {item.points.map((point) => (
                                            <li key={point}>{point}</li>
                                        ))}
                                    </ul>
                                )}
                            </CardContent>
                        </div>
                    )
                })}
            </div>
        </div>)
    );
}


function Education() {
    return (
        <div className="p-4 sm:p-7">
            <div className="text-center mb-8">
                <div className="flex items-center gap-2 justify-center">
                    <div className='h-[1px] w-full bg-slate-500'></div>
                    <h2 className="text-3xl font-bold">Education</h2>
                    <div className='h-[1px] w-full bg-slate-500'></div>
                </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
                {education.map((item) => (
                    <Card key={item.degree} className="p-6">
                        <CardDescription>{item.date}</CardDescription>
                        <CardTitle className="text-xl mt-3">{item.degree}</CardTitle>
                        <p className="mt-2 text-sky-500">{item.school}</p>
                        <CardDescription className="mt-1">{item.location}</CardDescription>
                    </Card>
                ))}
            </div>
        </div>
    )
}

function Languages() {
    if (!profile.languages?.length) return null;
    return (
        <div className="p-4 sm:p-7">
            <div className="text-center mb-8">
                <div className="flex items-center gap-2 justify-center">
                    <div className='h-[1px] w-full bg-slate-500'></div>
                    <h2 className="text-3xl font-bold">Languages</h2>
                    <div className='h-[1px] w-full bg-slate-500'></div>
                </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
                {profile.languages.map((item) => (
                    <Card key={item.name} className="p-6">
                        <CardTitle className="text-xl">{item.name}</CardTitle>
                        <CardDescription className="mt-2">{item.level}</CardDescription>
                    </Card>
                ))}
            </div>
        </div>
    )
}

function HeroSection() {
    return (
        <section className={`flex flex-col items-center justify-center gap-5`}>
            <img src={profile.photo} alt={profile.name} className={`w-[30%] h-[30%] md:w-[15%] md:h-[15%] lg:w-[15%] lg:h-[15%] rounded-3xl animate-float`} />
            <h1 className={"text-7xl font-extrabold text-center mt-5"}>{profile.name}</h1>
            <p className={"text-xl font-leading md:w-[50%] text-wrap text-center"}>{profile.tagline}</p>
            <p className="flex items-center gap-1 text-muted-foreground">
                <MapPin size={16} /> {profile.location}
            </p>
            <CvButton />
        </section>
    )
}

export default function About() {
    return (
        <ContentLayout pathname={"About"}>
            <HeroSection />
            <AboutMe />
            <Timeline />
            <Education />
            <Languages />
        </ContentLayout>
    )
}
