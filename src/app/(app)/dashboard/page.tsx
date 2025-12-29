'use client';
import { useAuth } from '@/hooks/use-auth';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Briefcase, FileText, Rocket } from 'lucide-react';
import Link from 'next/link';
import { CircularProgress } from '@/components/ui/circular-progress';

export default function DashboardPage() {
  const { user } = useAuth();

  const summary = {
    resumeScore: 78,
    topSkills: ['Python', 'SQL', 'Data Analysis', 'Pandas', 'Next.js'],
    recommendedCareer: 'Data Analyst',
  };

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {user?.displayName?.split(' ')[0] || 'User'}!
        </h1>
        <p className="text-muted-foreground">
          Here's a snapshot of your career profile.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column: Summary Cards */}
        <div className="lg:col-span-2 grid gap-6 sm:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Resume Score</CardTitle>
                    <CardDescription>Based on your latest analysis.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center space-y-4">
                    <CircularProgress value={summary.resumeScore} size={140} strokeWidth={10} />
                    <p className="text-sm text-muted-foreground">Good score! Keep improving.</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Top Skills</CardTitle>
                    <CardDescription>Highlights from your resume.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    {summary.topSkills.map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                </CardContent>
            </Card>

            <Card className="sm:col-span-2">
                <CardHeader>
                    <CardTitle>Recommended Career</CardTitle>
                    <CardDescription>Best career path based on your skills.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                            <Rocket className="h-10 w-10 text-accent" />
                        </div>
                        <div>
                            <p className="text-xl font-semibold">{summary.recommendedCareer}</p>
                            <p className="text-sm text-muted-foreground">This path shows strong alignment with your profile.</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>

        {/* Right Column: Quick Actions */}
        <div className="space-y-6">
            <Card className="bg-gradient-to-br from-primary to-accent text-primary-foreground">
                <CardHeader>
                    <CardTitle>Ready for the Next Step?</CardTitle>
                    <CardDescription className="text-primary-foreground/80">Analyze your resume to get updated insights.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild variant="secondary" className="w-full">
                        <Link href="/resume-analyzer">
                            Analyze Resume <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Quick Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <Button asChild variant="outline" className="w-full justify-start">
                        <Link href="/career-recommendation"><Rocket className="mr-2 h-4 w-4" /> View Career Paths</Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full justify-start">
                        <Link href="/job-openings"><Briefcase className="mr-2 h-4 w-4" /> Explore Job Openings</Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full justify-start">
                        <Link href="/resume-analyzer"><FileText className="mr-2 h-4 w-4" /> Re-analyze Resume</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
