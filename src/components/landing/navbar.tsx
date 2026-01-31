"use client";

import { Link } from "@/i18n/routing";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useLocale } from "next-intl";

export function Navbar() {
    const locale = useLocale();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-background/80 backdrop-blur-md border-b"
                    : "bg-transparent"
            )}
        >
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-foreground rounded-lg" /> {/* Logo Placeholder */}
                    <span className="font-bold text-xl tracking-tight hidden sm:block">Template</span>
                </Link>

                <nav className="hidden md:flex items-center gap-6">
                    <Link href="/#features" className="text-sm font-medium hover:text-primary transition-colors">
                        Features
                    </Link>
                    <Link href="/#testimonials" className="text-sm font-medium hover:text-primary transition-colors">
                        Testimonials
                    </Link>
                    <Link href="/#pricing" className="text-sm font-medium hover:text-primary transition-colors">
                        Pricing
                    </Link>
                    <Link href="/#faq" className="text-sm font-medium hover:text-primary transition-colors">
                        FAQ
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    <ModeToggle />
                    <Button size="sm" className="hidden sm:inline-flex rounded-full px-6" asChild>
                        <Link href="/dashboard">
                            Dashboard
                        </Link>
                    </Button>
                    {/* Mobile Menu Trigger could go here */}
                </div>
            </div>
        </header>
    );
}
