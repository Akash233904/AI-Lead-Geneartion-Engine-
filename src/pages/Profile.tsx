import { MainLayout } from '@/components/layout/MainLayout';
import { Header } from '@/components/layout/Header';
import { useAuth } from '@/context/AuthContext';
import { useLeads } from '@/hooks/useLeads';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    User,
    Mail,
    Shield,
    LogOut,
    TrendingUp,
    Users,
    ThermometerSun,
    ThermometerSnowflake,
    Activity
} from 'lucide-react';

export default function Profile() {
    const { user, logout } = useAuth();
    const { stats } = useLeads();

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    if (!user) return null;

    return (
        <MainLayout>
            <Header title="My Profile" subtitle="Manage your account settings" />
            <div className="p-6 max-w-5xl mx-auto space-y-8">

                {/* Profile Header Card */}
                <Card className="overflow-hidden border-none shadow-lg bg-gradient-to-br from-card to-muted/50">
                    <div className="h-32 bg-gradient-to-r from-primary/20 via-accent/20 to-background/20" />
                    <CardContent className="relative pt-0 px-8 pb-8">
                        <div className="flex flex-col md:flex-row items-center md:items-end -mt-16 gap-6">
                            <Avatar className="h-32 w-32 border-4 border-background shadow-xl ring-2 ring-primary/10">
                                <AvatarImage src={user.avatar} />
                                <AvatarFallback className="text-3xl font-bold bg-gradient-to-br from-primary to-accent text-primary-foreground">
                                    {getInitials(user.name)}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 text-center md:text-left space-y-2 mb-2">
                                <div>
                                    <h2 className="text-3xl font-bold tracking-tight">{user.name}</h2>
                                    <p className="text-muted-foreground font-medium flex items-center justify-center md:justify-start gap-2">
                                        <Mail className="h-4 w-4" /> {user.email}
                                    </p>
                                </div>
                                <div className="flex items-center justify-center md:justify-start gap-2">
                                    <Badge variant="secondary" className="px-3 py-1 gap-1">
                                        <Shield className="h-3 w-3" />
                                        {user.role === 'admin' ? 'Administrator' : 'User'}
                                    </Badge>
                                    <Badge variant="outline" className="px-3 py-1 bg-background/50 backdrop-blur-sm">
                                        Member since {new Date().getFullYear()}
                                    </Badge>
                                </div>
                            </div>
                            <Button onClick={logout} variant="destructive" className="gap-2 shadow-sm hover:shadow-md transition-all">
                                <LogOut className="h-4 w-4" />
                                Sign Out
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Stats Overview */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-blue-600">Total Leads</CardTitle>
                            <Users className="h-4 w-4 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.totalLeads}</div>
                            <p className="text-xs text-muted-foreground">Lifetime leads generated</p>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-red-500/10 to-transparent border-red-500/20">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-red-600">Hot Leads</CardTitle>
                            <TrendingUp className="h-4 w-4 text-red-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.hotLeads}</div>
                            <p className="text-xs text-muted-foreground">High conversion potential</p>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-orange-500/10 to-transparent border-orange-500/20">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-orange-600">Warm Leads</CardTitle>
                            <ThermometerSun className="h-4 w-4 text-orange-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.warmLeads}</div>
                            <p className="text-xs text-muted-foreground">Nurturing recommended</p>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-sky-500/10 to-transparent border-sky-500/20">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-sky-600">Cold Leads</CardTitle>
                            <ThermometerSnowflake className="h-4 w-4 text-sky-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.coldLeads}</div>
                            <p className="text-xs text-muted-foreground">Needs qualification</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Account Details */}
                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5 text-primary" />
                                Personal Information
                            </CardTitle>
                            <CardDescription>Your personal account details</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-3 gap-4 text-sm">
                                <div className="font-medium text-muted-foreground">Full Name</div>
                                <div className="col-span-2 font-medium">{user.name}</div>
                            </div>
                            <Separator />
                            <div className="grid grid-cols-3 gap-4 text-sm">
                                <div className="font-medium text-muted-foreground">Email Address</div>
                                <div className="col-span-2 font-medium">{user.email}</div>
                            </div>
                            <Separator />
                            <div className="grid grid-cols-3 gap-4 text-sm">
                                <div className="font-medium text-muted-foreground">Phone</div>
                                <div className="col-span-2 font-medium text-muted-foreground italic">Not provided</div>
                            </div>
                            <Separator />
                            <div className="grid grid-cols-3 gap-4 text-sm">
                                <div className="font-medium text-muted-foreground">Bio</div>
                                <div className="col-span-2 font-medium text-muted-foreground italic">No bio added yet</div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Activity className="h-5 w-5 text-primary" />
                                Account Activity
                            </CardTitle>
                            <CardDescription>Recent security and account events</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium">Last Login</p>
                                        <p className="text-xs text-muted-foreground">Just now</p>
                                    </div>
                                    <Badge variant="outline" className="text-green-600 bg-green-500/10 border-green-500/20">Active</Badge>
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium">Password Changed</p>
                                        <p className="text-xs text-muted-foreground">Never</p>
                                    </div>
                                    <Button variant="link" className="h-auto p-0 text-xs">Change</Button>
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium">Two-Factor Auth</p>
                                        <p className="text-xs text-muted-foreground">Not enabled</p>
                                    </div>
                                    <Button variant="link" className="h-auto p-0 text-xs">Enable</Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </MainLayout>
    );
}
