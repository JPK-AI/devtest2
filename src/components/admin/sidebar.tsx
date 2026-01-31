import Link from "next/link";
import { LayoutDashboard, Settings, Users, Shield, BarChart, Database } from "lucide-react";
import { Button } from "@/components/ui/button";

const menuItems = [
    { name: "Overview", icon: LayoutDashboard, href: "/admin" },
    { name: "Users", icon: Users, href: "/admin/users" },
    { name: "Analytics", icon: BarChart, href: "/admin/analytics" },
    { name: "System", icon: Database, href: "/admin/system" },
];

export function AdminSidebar() {
    return (
        <div className="w-64 border-r border-border bg-card flex flex-col h-screen sticky top-0">
            <div className="p-6 border-b border-border flex items-center gap-2">
                <div className="h-8 w-8 bg-destructive rounded-lg flex items-center justify-center">
                    <Shield className="h-4 w-4 text-white" />
                </div>
                <span className="font-semibold tracking-tighter text-lg">Admin Panel</span>
            </div>

            <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
                <div className="mb-4 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Management
                </div>

                {menuItems.map((item) => (
                    <Button
                        key={item.name}
                        variant="ghost"
                        asChild
                        className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
                    >
                        <Link href={item.href}>
                            <item.icon className="h-4 w-4" strokeWidth={1.5} />
                            {item.name}
                        </Link>
                    </Button>
                ))}
            </div>

            <div className="p-4 border-t border-border mt-auto">
                <Button variant="ghost" asChild className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all">
                    <Link href="/admin/settings">
                        <Settings className="h-4 w-4" strokeWidth={1.5} />
                        Settings
                    </Link>
                </Button>
            </div>
        </div>
    )
}
