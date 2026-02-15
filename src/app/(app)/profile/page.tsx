'use client';
import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LogOut, FileText, History, Edit, Github } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export default function ProfilePage() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [githubConnected, setGithubConnected] = useState(false);
  const [githubData, setGithubData] = useState<any>(null);

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
    });
    router.replace('/login');
  };

  const handleConnectGitHub = () => {
    // In a real app, this would initiate an OAuth flow.
    // For this prototype, we'll just simulate a successful connection.
    setGithubConnected(true);
    setGithubData({
      username: user?.displayName?.toLowerCase().replace(' ', '-') || 'git-user',
      public_repos: 25,
      followers: 150,
      top_languages: ['TypeScript', 'React', 'Node.js', 'Python'],
    });
    toast({
      title: 'GitHub Connected',
      description: 'Successfully connected your GitHub account.',
    });
  };

  const getInitials = (name?: string | null) => {
    if (!name) return 'U';
    return name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
          <Avatar className="h-24 w-24 text-3xl">
            <AvatarFallback className="bg-primary text-primary-foreground">
                {getInitials(user?.displayName)}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{user?.displayName}</h1>
            <p className="text-muted-foreground">{user?.email}</p>
            <Button variant="ghost" size="sm" className="mt-2 -ml-2">
              <Edit className="mr-2 h-4 w-4"/> Edit Profile
            </Button>
          </div>
          <div className="sm:ml-auto">
            <Button variant="destructive" onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" /> Log Out
            </Button>
          </div>
        </div>

        <div className="grid gap-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Github className="h-5 w-5" />
                        GitHub Integration
                    </CardTitle>
                    <CardDescription>
                        Connect your GitHub account to showcase your projects and activity.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {githubConnected ? (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <p className="font-medium">Username:</p>
                                <p className="text-muted-foreground">@{githubData.username}</p>
                            </div>
                             <div className="flex items-center justify-between">
                                <p className="font-medium">Public Repositories:</p>
                                <p className="text-muted-foreground">{githubData.public_repos}</p>
                            </div>
                            <div className="flex items-center justify-between">
                                <p className="font-medium">Followers:</p>
                                <p className="text-muted-foreground">{githubData.followers}</p>
                            </div>
                            <div>
                                <p className="font-medium mb-2">Top Languages:</p>
                                <div className="flex flex-wrap gap-2">
                                    {githubData.top_languages.map((lang: string) => (
                                        <Badge key={lang} variant="secondary">{lang}</Badge>
                                    ))}
                                </div>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => setGithubConnected(false)}>
                                Disconnect GitHub
                            </Button>
                        </div>
                    ) : (
                        <div className="text-center py-8 bg-secondary rounded-md">
                            <p className="text-muted-foreground mb-4">Display your coding activity by connecting your GitHub.</p>
                            <Button onClick={handleConnectGitHub}>
                                <Github className="mr-2 h-4 w-4" />
                                Connect with GitHub
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Uploaded Resumes
                    </CardTitle>
                    <CardDescription>
                        Manage your uploaded resumes here.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-8 bg-secondary rounded-md">
                        <p className="text-muted-foreground">No resumes uploaded yet.</p>
                        <Button variant="link" asChild>
                            <a href="/resume-analyzer">Upload your first resume</a>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <History className="h-5 w-5" />
                        Analysis History
                    </CardTitle>
                    <CardDescription>
                        Review your past resume analyses.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                <div className="text-center py-8 bg-secondary rounded-md">
                        <p className="text-muted-foreground">No analysis history available.</p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
