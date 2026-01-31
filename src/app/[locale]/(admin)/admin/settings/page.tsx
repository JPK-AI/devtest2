import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function AdminSettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-semibold tracking-tighter text-foreground">Settings</h1>
                <p className="text-muted-foreground mt-1">Manage system configurations and preferences.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>General Settings</CardTitle>
                    <CardDescription>Configure basic platform details.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="site-name">Site Name</Label>
                        <Input id="site-name" defaultValue="NextJS Template" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="admin-email">Admin Contact Email</Label>
                        <Input id="admin-email" defaultValue="admin@example.com" />
                    </div>
                </CardContent>
                <CardFooter className="border-t border-border px-6 py-4">
                    <Button>Save Changes</Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Feature Flags</CardTitle>
                    <CardDescription>Enable or disable experimental features.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between rounded-lg border border-border p-4">
                        <div className="space-y-0.5">
                            <Label className="text-base">Maintenance Mode</Label>
                            <p className="text-sm text-muted-foreground">Prevent users from accessing the site.</p>
                        </div>
                        <Switch />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-border p-4">
                        <div className="space-y-0.5">
                            <Label className="text-base">Beta Features</Label>
                            <p className="text-sm text-muted-foreground">Allow users to opt-in to beta features.</p>
                        </div>
                        <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-border p-4">
                        <div className="space-y-0.5">
                            <Label className="text-base">Debug Mode</Label>
                            <p className="text-sm text-muted-foreground">Show detailed error logs in dashboard.</p>
                        </div>
                        <Switch />
                    </div>
                </CardContent>
                <CardFooter className="border-t border-border px-6 py-4">
                    <Button>Save Preferences</Button>
                </CardFooter>
            </Card>
        </div>
    );
}
