import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/icons';
import { BarChart, Briefcase, Wand2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id);
const heroImage = findImage('landing-hero');
const feature1Image = findImage('landing-feature-1');

const LandingHeader = () => (
  <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div className="container flex h-16 items-center justify-between">
      <Link href="/" className="flex items-center gap-2">
        <Logo className="h-6 w-6 text-primary" />
        <span className="font-bold">CareerCompass AI</span>
      </Link>
      <div className="flex items-center gap-2">
        <Button variant="ghost" asChild>
          <Link href="/login">Sign In</Link>
        </Button>
        <Button asChild>
          <Link href="/signup">Get Started</Link>
        </Button>
      </div>
    </div>
  </header>
);

const LandingFooter = () => (
  <footer className="border-t">
    <div className="container py-6 text-center text-sm text-muted-foreground">
      <p>&copy; {new Date().getFullYear()} CareerCompass AI. All rights reserved.</p>
    </div>
  </footer>
);

const features = [
    {
      icon: <Wand2 className="h-8 w-8 text-primary" />,
      title: 'AI-Powered Resume Analysis',
      description: 'Get instant feedback on your resume. Our AI identifies key skills, quantifies your strengths, and provides a score to help you stand out.',
    },
    {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: 'Personalized Career Paths',
      description: 'Discover career paths perfectly aligned with your skills and experience. We provide data-driven recommendations to guide your next step.',
    },
    {
      icon: <Briefcase className="h-8 w-8 text-primary" />,
      title: 'Curated Job Openings',
      description: 'Stop endless scrolling. We bring you relevant job opportunities from top companies, filtered to match your recommended career tracks.',
    },
  ];

export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <LandingHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32">
          <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 dark:opacity-20"
          >
            <div className="blur-[106px] h-56 bg-gradient-to-br from-primary to-purple-400 dark:from-blue-700"></div>
            <div className="blur-[106px] h-32 bg-gradient-to-r from-cyan-400 to-sky-300 dark:to-indigo-600"></div>
          </div>
          <div className="container relative text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl font-headline">
              Navigate Your Career with AI Precision
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Transform your resume into a career roadmap. Get AI-driven insights, personalized recommendations, and find the job you were meant for.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/signup">Start for Free</Link>
              </Button>
            </div>
             <div className="mt-12">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  width={1000}
                  height={600}
                  data-ai-hint={heroImage.imageHint}
                  className="rounded-lg shadow-2xl mx-auto"
                  priority
                />
              )}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 md:py-32 bg-secondary/50">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
                Your Personal Career Co-Pilot
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Everything you need to launch your career, all in one platform.
              </p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      {feature.icon}
                    </div>
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 md:py-32">
            <div className="container">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
                        Simple Steps to Success
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Get from resume to recommended role in minutes.
                    </p>
                </div>
                <div className="mt-16 grid items-center gap-12 md:grid-cols-2">
                    <div className="space-y-8">
                        <div className="flex gap-4">
                            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">1</div>
                            <div>
                                <h3 className="text-xl font-semibold">Upload Your Resume</h3>
                                <p className="mt-1 text-muted-foreground">Simply paste your resume text into our analyzer. No complex uploads needed.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">2</div>
                            <div>
                                <h3 className="text-xl font-semibold">Get Instant Analysis</h3>
                                <p className="mt-1 text-muted-foreground">Our AI instantly processes your resume to identify skills, score its quality, and suggest improvements.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">3</div>
                            <div>
                                <h3 className="text-xl font-semibold">Explore Your Future</h3>
                                <p className="mt-1 text-muted-foreground">Receive personalized career recommendations and browse curated job openings that match your unique profile.</p>
                            </div>
                        </div>
                    </div>
                     <div>
                        {feature1Image && (
                            <Image
                            src={feature1Image.imageUrl}
                            alt={feature1Image.description}
                            width={600}
                            height={400}
                            data-ai-hint={feature1Image.imageHint}
                            className="rounded-lg shadow-xl"
                            />
                        )}
                    </div>
                </div>
            </div>
        </section>

      </main>
      <LandingFooter />
    </div>
  );
}
