import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

import { Users, Server, Activity, DollarSign } from "lucide-react";

export default function AdminDashboardPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tighter text-foreground">Admin Overview</h1>
                    <p className="text-muted-foreground mt-1">System status and key metrics.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-card/50 hover:bg-card/80 transition-all border-border/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12,345</div>
                        <p className="text-xs text-muted-foreground">+12% from last month</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 hover:bg-card/80 transition-all border-border/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
                        <Activity className="h-4 w-4 text-emerald-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">573</div>
                        <p className="text-xs text-muted-foreground">+201 since last hour</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 hover:bg-card/80 transition-all border-border/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Server Load</CardTitle>
                        <Server className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">24%</div>
                        <p className="text-xs text-muted-foreground">-4% from yesterday</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 hover:bg-card/80 transition-all border-border/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-white" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$45,231.89</div>
                        <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Recent Signups</CardTitle>
                        <CardDescription>Latest users to join the platform.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                                            {String.fromCharCode(64 + i)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">User {i}</p>
                                            <p className="text-xs text-muted-foreground">user{i}@example.com</p>
                                        </div>
                                    </div>
                                    <div className="text-xs text-muted-foreground">2 min ago</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>System Health</CardTitle>
                        <CardDescription>Operational status of key services.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {["Database", "Auth Service", "API Gateway", "Storage", "CDN"].map((service) => (
                                <div key={service} className="flex items-center justify-between border-b border-border pb-2 last:border-0 last:pb-0">
                                    <span className="text-sm font-medium">{service}</span>
                                    <span className="flex items-center gap-2 text-xs text-emerald-500">
                                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        Operational
                                    </span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
