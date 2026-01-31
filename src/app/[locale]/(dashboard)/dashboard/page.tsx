import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Activity, BookOpen, CheckCircle, Clock } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tighter text-foreground">Dashboard</h1>
                    <p className="text-muted-foreground mt-1">Overview of your certification progress.</p>
                </div>
                <Button asChild variant="outline" className="border-border hover:bg-muted/50">
                    <Link href="/">Back to Home</Link>
                </Button>
            </div>

            <div className="grid grid-cols-12 gap-6 auto-rows-min">
                {/* Main Study Block - Current Certification */}
                <Card className="col-span-12 md:col-span-8 min-h-[400px]">
                    <CardHeader className="pb-4">
                        <CardTitle className="text-xl font-semibold tracking-tighter flex items-center gap-2">
                            <BookOpen className="h-5 w-5 text-cobalt" strokeWidth={1.5} />
                            Current Certification
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-full">
                        <div className="relative pl-4 space-y-8 h-full">
                            {/* Vertical connecting line */}
                            <div className="absolute left-[23px] top-2 bottom-10 w-px bg-border z-0"></div>

                            {/* Tree Node 1: Completed */}
                            <div className="relative z-10 flex items-start gap-4 animate-fade-in-up" style={{ "--duration": "0.1" } as React.CSSProperties}>
                                <div className="h-5 w-5 rounded-full bg-background border border-lime flex items-center justify-center shadow-[0_0_15px_-3px_rgba(204,255,0,0.4)] mt-1">
                                    <CheckCircle className="h-3 w-3 text-lime" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-medium text-foreground">Foundation Principles</h4>
                                    <p className="text-xs text-muted-foreground">Completed on Jan 10</p>
                                </div>
                            </div>

                            {/* Tree Node 2: Active */}
                            <div className="relative z-10 flex items-start gap-4 animate-fade-in-up" style={{ "--duration": "0.2" } as React.CSSProperties}>
                                <div className="h-5 w-5 rounded-full bg-background border border-cobalt flex items-center justify-center shadow-[0_0_15px_-3px_rgba(46,91,255,0.4)] mt-1">
                                    <div className="h-2 w-2 rounded-full bg-cobalt animate-pulse" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-medium text-foreground">Advanced Patterns</h4>
                                    <p className="text-xs text-cobalt">In Progress - 75%</p>
                                    <div className="w-full h-1.5 bg-muted mt-2 rounded-full w-[200px] overflow-hidden">
                                        <div className="h-full bg-cobalt w-[75%] rounded-full" />
                                    </div>
                                </div>
                            </div>

                            {/* Tree Node 3: Pending */}
                            <div className="relative z-10 flex items-start gap-4 opacity-50 animate-fade-in-up" style={{ "--duration": "0.3" } as React.CSSProperties}>
                                <div className="h-5 w-5 rounded-full bg-background border border-border flex items-center justify-center mt-1">
                                    <div className="h-2 w-2 rounded-full bg-muted" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-medium text-foreground">System Architecture</h4>
                                    <p className="text-xs text-muted-foreground">Locked</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Sidebar Stats */}
                <div className="col-span-12 md:col-span-4 space-y-4">
                    <Card className="hover:border-white/20 transition-all">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                <Activity className="h-4 w-4" strokeWidth={1.5} />
                                Total Study Hours
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold tracking-tighter">128.5</div>
                            <p className="text-xs text-muted-foreground mt-1">+12% from last week</p>
                        </CardContent>
                    </Card>

                    <Card className="hover:border-white/20 transition-all">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                <CheckCircle className="h-4 w-4" strokeWidth={1.5} />
                                Modules Completed
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold tracking-tighter">12/24</div>
                            <p className="text-xs text-muted-foreground mt-1">50% Completion</p>
                        </CardContent>
                    </Card>

                    <Card className="hover:border-white/20 transition-all relative overflow-hidden group">
                        <div className="absolute inset-0 bg-cobalt/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                <Clock className="h-4 w-4" strokeWidth={1.5} />
                                Streak
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold tracking-tighter text-cobalt flex items-baseline gap-1">
                                7 <span className="text-sm font-normal text-muted-foreground">days</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
