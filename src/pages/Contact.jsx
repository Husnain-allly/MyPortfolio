import { useState, useEffect } from 'react'
import emailjs from "@emailjs/browser";
import { ContentLayout } from "@/components/layout/content-layout";
import { Github, Facebook, Instagram, Linkedin, Terminal } from 'lucide-react';
import { CardDescription, CardTitle } from '@/components/ui/card';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from '@/components/ui/textarea';
import { Spinner } from '@/components/ui/spinner';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { CvButton } from "@/components/cv-button";
import { profile } from "@/data/profile";

// Set these in .env.local (see .env.example).
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const SOCIAL_ICONS = {
    github: Github,
    facebook: Facebook,
    instagram: Instagram,
    linkedin: Linkedin,
};

const formSchema = z.object({
    name: z.string({ invalid_type_error: "Name must be string" }).min(2, "Name must be at least 2 characters").max(50).nonempty("Name is required"),
    email: z.string().email({ message: "Invalid email address" }).nonempty("Email is required"),
    message: z.string().min(10, "Message must be at least 10 characters").max(500, "Message must be at most 500 characters").nonempty("Message is required"),
})

function AlertMessage({ alert, onHide }) {
    useEffect(() => {
        if (!alert) return;
        const timeout = setTimeout(onHide, 4000);
        return () => clearTimeout(timeout);
    }, [alert]);

    return (
        <div
            className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 transition-opacity duration-500 ${
                alert ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
        >
            <Alert variant={alert?.error ? "destructive" : "default"} className="relative z-10 w-96 bg-background">
                <Terminal className="h-4 w-4" />
                <AlertTitle>{alert?.title}</AlertTitle>
                <AlertDescription>{alert?.message}</AlertDescription>
            </Alert>
        </div>
    );
}

export function ContactForm() {
    const [submitting, setSubmitting] = useState(false);
    const [alert, setAlert] = useState(null);
    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },
    })

    async function onSubmit(values) {
        try {
            setSubmitting(true);
            if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
                throw new Error("EmailJS is not configured: set the VITE_EMAILJS_* variables in .env.local");
            }
            // Template variables: {{name}}, {{email}}, {{message}}, {{time}}
            await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                ...values,
                time: new Date().toLocaleString(),
            }, {
                publicKey: EMAILJS_PUBLIC_KEY,
            });
            form.reset();
            setAlert({ title: "Success!", message: "Message sent successfully" });
        } catch (err) {
            console.error(err);
            setAlert({
                error: true,
                title: "Message not sent",
                message: `Something went wrong. Please email me directly at ${profile.email}.`,
            });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <Form {...form}>
            <AlertMessage alert={alert} onHide={() => setAlert(null)} />
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter your name" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter your email" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Type your message here" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <Button type="submit" className="w-24" disabled={submitting}>
                    {!submitting && "Submit"}
                    {submitting && <Spinner className={"text-white dark:text-black"} />}
                </Button>
            </form>
        </Form>
    )
}

export default function Contact() {
    return (
        <ContentLayout pathname={"Contact"}>

            <section className='flex flex-col md:flex-row lg:flex-row gap-5'>
                <div className='basis-1/2 flex flex-col gap-7 justify-center'>
                    <div className='flex gap-4'>
                        {Object.entries(profile.socials).map(([name, url]) => {
                            const Icon = SOCIAL_ICONS[name];
                            return Icon && (
                                <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}>
                                    <Icon size={24} />
                                </a>
                            );
                        })}
                    </div>
                    <CardTitle className="text-6xl">I Look Forward to <span className='text-sky-500'>Connecting</span> With You!</CardTitle>
                    <CardDescription className='text-lg font-bold'>
                        Whether you have a question, a collaboration idea, a thought to share, or just want to say hi, feel free to reach out.
                    </CardDescription>
                    <div className='flex flex-col'>
                        <CardDescription className="text-[16px]"><span className='font-bold text-sky-600'>Email: </span>{profile.email}</CardDescription>
                        <CardDescription className="text-[16px]"><span className='font-bold text-sky-600'>Phone: </span>{profile.phone}</CardDescription>
                        <CardDescription className="text-[16px]"><span className='font-bold text-sky-600'>Location: </span>{profile.location}</CardDescription>
                        {profile.availability && (
                            <CardDescription className="text-[16px]"><span className='font-bold text-sky-600'>Availability: </span>{profile.availability}</CardDescription>
                        )}
                    </div>
                    <div>
                        <CvButton variant="outline" />
                    </div>
                </div>
                <div className='w-[10px]'></div>
                <div className='basis-1/2 flex flex-col justify-center'>
                    <ContactForm />
                </div>
            </section>
        </ContentLayout>
    )
}
