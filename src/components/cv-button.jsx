import { FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function CvButton({ variant = "default" }) {
    if (!profile.cv) return null;
    return (
        <Button variant={variant} asChild>
            <a href={profile.cv} target="_blank" rel="noreferrer">
                <FileDown /> Download CV
            </a>
        </Button>
    )
}
