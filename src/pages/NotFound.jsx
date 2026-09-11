import { Link } from "react-router-dom";
import { ContentLayout } from "@/components/layout/content-layout";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <ContentLayout pathname="Not Found">
            <section className="flex flex-col items-center justify-center gap-5 py-24 text-center">
                <h1 className="text-7xl font-extrabold">404</h1>
                <p className="text-xl text-muted-foreground">This page doesn’t exist.</p>
                <Button asChild>
                    <Link to="/">Back to home</Link>
                </Button>
            </section>
        </ContentLayout>
    )
}
