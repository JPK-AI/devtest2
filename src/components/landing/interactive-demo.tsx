export function InteractiveDemo() {
    return (
        <section className="py-24 bg-muted/10 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Experience the Power</h2>
                    <p className="text-muted-foreground">
                        See how our intelligent automation works in real-time.
                    </p>
                </div>

                <div className="relative mx-auto max-w-6xl aspect-[16/9] bg-card border rounded-xl shadow-2xl flex items-center justify-center overflow-hidden">
                    {/* 
                  This would ideally be a video or an interactive iframe. 
                  For the skeleton, we use a placeholder with animation instructions.
                */}
                    <div className="text-center p-8">
                        <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                            <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-primary border-b-[15px] border-b-transparent ml-2" />
                        </div>
                        <p className="text-xl font-medium text-muted-foreground">Interactive Demo / Micro-Video</p>
                        <p className="text-sm text-muted-foreground mt-2">Looping GIF or 10s video showing UI interactions</p>
                    </div>

                    {/* Simulated UI Elements */}
                    <div className="absolute top-4 left-4 right-4 h-12 bg-muted/50 rounded-lg" />
                    <div className="absolute top-20 left-4 w-64 bottom-4 bg-muted/50 rounded-lg" />
                    <div className="absolute top-20 left-72 right-4 bottom-4 bg-muted/30 rounded-lg p-6">
                        <div className="space-y-4">
                            <div className="h-8 w-3/4 bg-muted/50 rounded" />
                            <div className="h-4 w-1/2 bg-muted/50 rounded" />
                            <div className="h-4 w-full bg-muted/50 rounded" />
                            <div className="h-32 w-full bg-muted/50 rounded" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
