import { useState } from 'react'
import { useParams } from "react-router-dom";
import { ArrowUpRight } from 'lucide-react'
import { ContentLayout } from "@/components/layout/content-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import NotFound from "@/pages/NotFound";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { slugify } from "@/lib/utils";

const titleTypography = "scroll-m-20 text-2xl font-semibold tracking-tight"
const descriptionTypography = "leading-7 [&:not(:first-child)]:mt-6 text-lg"

function Separator() {
    return (
        <div className={`w-full h-[1px] bg-[#18181b] my-5`} />
    )
}

function HeadingSeparator() {
    return (
        <div className={`w-full my-4`} />
    )
}

function ExternalButton({ href, variant, className, children }) {
    return (
        <Button variant={variant} className={className} asChild>
            <a href={href} target="_blank" rel="noreferrer">
                {children}
                <ArrowUpRight />
            </a>
        </Button>
    )
}

function CopyRightAlert({ copyRightInfo }) {
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="ghost">© Copyright info</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Copyright Info</AlertDialogTitle>
                    <AlertDialogDescription>
                        {copyRightInfo}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction>Got it</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}

// Hides itself if the screenshot is missing from /public.
function ProjectImage({ src }) {
    const [failed, setFailed] = useState(false);
    if (!src || failed) return null;
    return (
        <div className={`my-10 w-full justify-center flex`}>
            <img src={src} alt={'Project Image'} width={800} height={400} onError={() => setFailed(true)} />
        </div>
    )
}

function BodySection({ description, problem, solution, features = [], techStack, copyRightInfo, demoUrl }) {
    return (
        <section className={`flex md:flex-row lg:flex-row flex-col w-full gap-7 mt-7`}>
            <Card className={`basis-[3/5] w-full pt-7`}>
                <CardContent>
                    <CardTitle className={`${titleTypography}`}>Problem Statement</CardTitle><HeadingSeparator />
                    <CardDescription className={`${descriptionTypography}`}>
                        {problem || description}
                    </CardDescription>
                    {solution && (<>
                        <Separator />
                        <CardTitle className={`${titleTypography}`}>Solution</CardTitle><HeadingSeparator />
                        <CardDescription className={`${descriptionTypography}`}>
                            {solution}
                        </CardDescription>
                    </>)}
                    {features.length > 0 && (<>
                        <Separator />
                        <CardTitle className={`${titleTypography}`}>Key Features</CardTitle>
                        <div className={`w-full my-6`} />
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className={`mb-4 grid first:mt-2 grid-cols-[25px_1fr] items-start pb-4 last:mb-0 last:pb-0`}
                            >
                                <span className="flex h-2 w-2 translate-y-2 rounded-full bg-sky-500" />
                                <div className="space-y-1">
                                    <CardTitle className={`${descriptionTypography}`}>
                                        {feature.title}
                                    </CardTitle>
                                    <CardDescription className={`text-md`}>
                                        {feature.description}
                                    </CardDescription>
                                </div>
                            </div>
                        ))}
                    </>)}
                </CardContent>
            </Card>
            <Card className={`basis-2/5 w-full`}>
                {demoUrl && (
                    <CardHeader>
                        <ExternalButton href={demoUrl} variant="outline" className="w-fit">
                            Open Demo
                        </ExternalButton>
                    </CardHeader>
                )}
                <CardContent className={demoUrl ? "" : "pt-6"}>
                    {techStack.map((tech) => (
                        <Badge key={tech} variant={'secondary'} className={`m-1 rounded-sm text-sm`}>{tech}</Badge>
                    ))}
                </CardContent>
                <CardFooter>
                    <CopyRightAlert copyRightInfo={copyRightInfo} />
                </CardFooter>
            </Card>
        </section>
    )
}

function HeaderSection({ title, role, date, githubUrl }) {
    return (
        <section>
            <Card className={`flex justify-between items-center gap-4 h-fit py-5 px-7`}>
                <div>
                    <CardTitle className={"text-3xl font-extrabold"}>{title}</CardTitle>
                    {(role || date) && (
                        <p className="mt-2 text-sm text-sky-500">{[role, date].filter(Boolean).join(" · ")}</p>
                    )}
                </div>
                {githubUrl && (
                    <ExternalButton href={githubUrl} variant="secondary" className="flex gap-3 h-full">
                        Open in GitHub
                    </ExternalButton>
                )}
            </Card>
        </section>
    )
}

export default function ProjectDetail() {
    const { projectId } = useParams();
    const project = projects.find((p) => slugify(p.title) === projectId);

    if (!project) return <NotFound />;

    const copyRightInfo = project.copyRightInfo ?? `© ${new Date().getFullYear()} by ${profile.name}. All rights reserved.`;

    return (
        <ContentLayout pathname={`Portfolio/${project.title}`}>
            <HeaderSection {...project} />
            <ProjectImage src={project.image} />
            <BodySection {...project} copyRightInfo={copyRightInfo} />
        </ContentLayout>
    )
}
