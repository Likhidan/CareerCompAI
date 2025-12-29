'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Rocket, BarChart2, CheckCircle } from 'lucide-react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';

const recommendations = [
  {
    role: 'Data Analyst',
    relevance: 88,
    description: 'Strong alignment with your analytical and technical skills like Python and SQL. This path focuses on interpreting data to drive business decisions.',
    keySkills: ['SQL', 'Python', 'Data Visualization', 'Statistics']
  },
  {
    role: 'Backend Developer',
    relevance: 72,
    description: 'Good match due to your programming skills. This role involves building and maintaining the server-side of web applications.',
    keySkills: ['Node.js', 'Python', 'Databases', 'API Design']
  },
  {
    role: 'Machine Learning Engineer',
    relevance: 65,
    description: 'A potential growth area. Builds upon your current skills to develop and deploy machine learning models.',
    keySkills: ['Python', 'TensorFlow/PyTorch', 'Algorithms', 'Data Modeling']
  },
];

const chartData = recommendations.map(rec => ({ name: rec.role, relevance: rec.relevance }));

const chartConfig = {
  relevance: {
    label: "Relevance",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;


export default function CareerRecommendationPage() {
  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Career Recommendations</h1>
        <p className="text-muted-foreground">
          Top career paths suggested by our AI based on your profile.
        </p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <BarChart2 className="h-6 w-6 text-primary" />
            Relevance Overview
          </CardTitle>
          <CardDescription>
            A comparison of how well your skills align with different career paths.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <BarChart accessibilityLayer data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel indicator="dot" />}
              />
              <Bar dataKey="relevance" fill="var(--color-relevance)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {recommendations.map((rec) => (
          <Card key={rec.role} className="flex flex-col hover:shadow-lg transition-shadow">
            <CardHeader>
                <div className='flex items-center justify-between'>
                    <CardTitle className="flex items-center gap-2 text-xl">
                        <Rocket className="h-6 w-6 text-accent" />
                        {rec.role}
                    </CardTitle>
                    <span className='text-lg font-bold text-primary'>{rec.relevance}%</span>
                </div>
              <CardDescription>Match Score</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-between">
              <p className="text-sm text-muted-foreground mb-4">{rec.description}</p>
              <div>
                <h4 className="font-semibold mb-2 text-sm">Key Skills for this role:</h4>
                <ul className="space-y-2">
                  {rec.keySkills.map(skill => (
                    <li key={skill} className="flex items-center text-xs text-muted-foreground">
                      <CheckCircle className="h-3.5 w-3.5 mr-2 text-green-500" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
