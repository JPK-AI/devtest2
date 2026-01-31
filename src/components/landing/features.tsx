import { Card, CardContent } from "@/components/ui/card";
import { Zap, Shield, BarChart3, Globe } from "lucide-react";

export function Features() {
    return (
        <section id="features" className="py-24">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Packed with Powerful Features</h2>
                    <p className="text-muted-foreground">
                        Everything you need to build scalable, high-performance web applications.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                    {/* Feature 1 - Large */}
                    <Card className="md:col-span-2 overflow-hidden relative group">
                        <CardContent className="h-full p-6 flex flex-col justify-between">
                            <div>
                                <div className="p-2 w-fit rounded-lg bg-primary/10 text-primary mb-4">
                                    <Zap className="h-6 w-6" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Lightning Fast Performance</h3>
                                <p className="text-muted-foreground">Optimized for Core Web Vitals with automatic image optimization and static generation.</p>
                            </div>
                            {/* Decorative Visual */}
                            <div className="absolute right-0 bottom-0 w-1/2 h-1/2 bg-gradient-to-tl from-primary/10 to-transparent rounded-tl-full translate-y-12 translate-x-12 group-hover:scale-110 transition-transform duration-500" />
                        </CardContent>
                    </Card>

                    {/* Feature 2 */}
                    <Card className="md:col-span-1 overflow-hidden relative group">
                        <CardContent className="h-full p-6 flex flex-col justify-between">
                            <div>
                                <div className="p-2 w-fit rounded-lg bg-primary/10 text-primary mb-4">
                                    <Shield className="h-6 w-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Enterprise Security</h3>
                                <p className="text-muted-foreground">Built-in protection against XSS, CSRF, and other common vulnerabilities.</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Feature 3 */}
                    <Card className="md:col-span-1 overflow-hidden relative group">
                        <CardContent className="h-full p-6 flex flex-col justify-between">
                            <div>
                                <div className="p-2 w-fit rounded-lg bg-primary/10 text-primary mb-4">
                                    <BarChart3 className="h-6 w-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Real-time Analytics</h3>
                                <p className="text-muted-foreground">Track user engagement and conversion rates with precision.</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Feature 4 - Large */}
                    <Card className="md:col-span-2 overflow-hidden relative group">
                        <CardContent className="h-full p-6 flex flex-col justify-between">
                            <div>
                                <div className="p-2 w-fit rounded-lg bg-primary/10 text-primary mb-4">
                                    <Globe className="h-6 w-6" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Global Edge Network</h3>
                                <p className="text-muted-foreground">Deploy your application to the edge for low latency tailored experience worldwide.</p>
                            </div>
                            {/* Decorative Visual */}
                            <div className="absolute right-0 bottom-0 w-1/2 h-1/2 bg-gradient-to-tl from-primary/10 to-transparent rounded-tl-full translate-y-12 translate-x-12 group-hover:scale-110 transition-transform duration-500" />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
