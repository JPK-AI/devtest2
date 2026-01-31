import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";


export function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-12">
                    {/* Hook/Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-sm font-medium mb-8 animate-fade-in-up">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        <span>New Version 2.0 Released</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                        Ship High-Performance <br className="hidden md:block" />
                        <span className="text-primary">Landing Pages</span> Faster
                    </h1>

                    <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                        A high-intent, converting Next.js template designed for 2026 standards.
                        Optimized for speed, SEO, and user experience.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                        <Button size="lg" className="h-12 px-8 text-base rounded-full w-full sm:w-auto">
                            Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                        <Button size="lg" variant="outline" className="h-12 px-8 text-base rounded-full w-full sm:w-auto">
                            View Live Demo
                        </Button>
                    </div>

                    <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                            <span>No credit card required</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                            <span>14-day free trial</span>
                        </div>
                    </div>
                </div>

                {/* Visual / Micro-demo */}
                <div className="mt-16 relative mx-auto max-w-5xl rounded-xl border bg-card/50 shadow-2xl overflow-hidden animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
                    <div className="aspect-video w-full bg-muted/50 flex items-center justify-center text-muted-foreground">
                        {/* Placeholder for Hero Image 1280x720 */}
                        <div className="text-center">
                            <p className="mb-2 font-medium">Hero Image / App Interface</p>
                            <p className="text-xs">1280 x 720 px (16:9)</p>
                        </div>
                    </div>
                    {/* Decorative glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-primary/5 blur-[100px] pointer-events-none" />
                </div>
            </div>
        </section>
    );
}
