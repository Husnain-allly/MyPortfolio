import React from 'react'
import { ContentLayout } from "@/Components/admin-panel/content-layout";
import Image from 'next/image'
import MeImage from "@/public/Me.jpeg";
import { CardContent, CardTitle, CardDescription } from '@/Components/ui/card';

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
                    I am a student, programmer and gamer. I love to code and play game. I have been coding for the past 5 years and have worked on a variety of projects made in languages like Mern, python, C++, Java and JavaScript. I am currently studying computer science at a leading university in Pakistan named FAST National University of Computing And Emerging Sciences. I am passionate about technology and its potential to change the world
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
                {timelineData.map((data, index) => {
                    return (
                        <div className="grid gap-1 text-sm relative" key={index}>
                            <div
                                className="aspect-square w-3 bg-sky-500 rounded-full absolute left-0 translate-x-[-29.5px] z-10 top-1 " />
                            <CardDescription>{data.date}</CardDescription>
                            <CardContent className="mt-4">
                                <CardTitle className="text-xl mb-3">{data.title}</CardTitle>
                                <CardDescription className="text-[17px]">
                                    {data.description}
                                </CardDescription>
                            </CardContent>
                        </div>
                    )
                })}
            </div>
        </div>)
    );
}


function HeroSection() {
    return (
        <section className={`flex flex-col items-center justify-center gap-5`}>
            <Image src={MeImage} alt={"My Image"} className={`w-[30%] h-[30%] md:w-[15%] md:h-[15%] lg:w-[15%] lg:h-[15%] rounded-3xl animate-float`}></Image>
            <h1 className={"text-7xl font-extrabold text-center mt-5"}>Husnain Ali</h1>
            <p className={"text-xl font-leading w-[50%] text-wrap text-center"}>Student, Programmer and Gamer.</p>
        </section>
    )
}

const timelineData = [
  {
    date: "Current",
    title: "Freelancer and Student",
    description:
      "Currently, I am working as a freelancer while exploring new technologies and techniques. I actively take on web development projects to strengthen my practical skills."
  },
  {
    date: "June 2025",
    title: "Second Internship",
    description:
      "I began my second internship as an Associate Software Engineer at a leading software company in Pakistan, Apimatic. I worked on backend API creation, SDK generation, and OpenAPI specification files."
  },
  {
    date: "July 2024",
    title: "First Internship",
    description:
      "I got my first internship as a Software Developer in the IT industry, where I learned full-stack web development and built several MERN stack projects from scratch."
  },
  {
    date: "January 2023",
    title: "UI/UX Designer",
    description:
      "I worked remotely as a UI/UX Designer for a Lahore-based IT company for one month, where I contributed to designing intuitive and visually appealing interfaces for client projects."
  },
  {
    date: "June 2022",
    title: "Web Programming Course",
    description:
      "I completed a hands-on web programming course focused on the MERN Stack, strengthening my skills in JavaScript, React, Node.js, and MongoDB through project-based learning."
  },
  {
    date: "August 2021",
    title: "Started Off with My First Program In Fast Islamabad",
    description:
      "I wrote my first 'Hello World' program in C++, marking the beginning of my exciting journey into computer science and software development."
  }
];


export default function Page() {
    return (
        <ContentLayout pathname={"About"}>
            <HeroSection />
            <AboutMe />
            <Timeline />
        </ContentLayout>
    )
}