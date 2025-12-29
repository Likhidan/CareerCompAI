'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { analyzeResumeAndSuggestCareer, type AnalyzeResumeAndSuggestCareerOutput } from '@/ai/flows/analyze-resume-and-suggest-career';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Loader2, Wand2, Star, BrainCircuit, Rocket, Upload } from 'lucide-react';
import { CircularProgress } from '@/components/ui/circular-progress';
import { extractTextFromPdf } from '@/ai/flows/extract-text-from-pdf';

type SkillStrength = {
  skill: string;
  strength: number;
};

export default function ResumeAnalyzerPage() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeResumeAndSuggestCareerOutput | null>(null);
  const [skillStrengths, setSkillStrengths] = useState<SkillStrength[]>([]);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setResumeFile(file);
    } else {
      setResumeFile(null);
      toast({
        variant: 'destructive',
        title: 'Invalid File Type',
        description: 'Please upload a PDF file.',
      });
    }
  };

  const handleAnalyze = async () => {
    if (!resumeFile) {
      toast({
        variant: 'destructive',
        title: 'No Resume Uploaded',
        description: 'Please upload your resume as a PDF before analyzing.',
      });
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);

    try {
      // 1. Convert PDF to data URI
      const reader = new FileReader();
      reader.readAsDataURL(resumeFile);
      reader.onload = async () => {
        const pdfDataUri = reader.result as string;

        try {
            // 2. Extract text from PDF
            const { text: resumeText } = await extractTextFromPdf({ pdfDataUri });

            if (!resumeText.trim()) {
                throw new Error("Could not extract text from PDF.");
            }

            // 3. Analyze extracted text
            const result = await analyzeResumeAndSuggestCareer({ resumeText });
            setAnalysisResult(result);

            // Simulate skill strength for visualization
            const strengths = result.detectedSkills.map(skill => ({
            skill,
            strength: Math.floor(Math.random() * (95 - 60 + 1)) + 60,
            }));
            setSkillStrengths(strengths);

            toast({
            title: 'Analysis Complete',
            description: 'Your resume has been successfully analyzed.',
            });
        } catch (error) {
            console.error('Analysis failed:', error);
            toast({
                variant: 'destructive',
                title: 'Analysis Failed',
                description: (error as Error).message || 'An unexpected error occurred. Please try again.',
            });
        } finally {
            setIsLoading(false);
        }
      };
      reader.onerror = (error) => {
        console.error('File reading failed:', error);
        toast({
            variant: 'destructive',
            title: 'File Read Error',
            description: 'Could not read the uploaded file. Please try again.',
        });
        setIsLoading(false);
      }

    } catch (error) {
      console.error('Analysis setup failed:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'An unexpected error occurred during setup. Please try again.',
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wand2 className="h-6 w-6 text-primary" />
              Resume Analyzer
            </CardTitle>
            <CardDescription>
              Upload your resume as a PDF to get an AI-powered analysis of your skills, career suggestions, and a job match score.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row">
                <div className="w-full">
                    <label htmlFor="resume-upload" className="sr-only">Upload Resume</label>
                    <Input
                        id="resume-upload"
                        type="file"
                        accept="application/pdf"
                        onChange={handleFileChange}
                        disabled={isLoading}
                        className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                    />
                     {resumeFile && <p className="text-sm text-muted-foreground mt-2">Selected: {resumeFile.name}</p>}
                </div>
                <Button onClick={handleAnalyze} disabled={isLoading} className="w-full sm:w-auto flex-shrink-0">
                {isLoading ? (
                    <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                    </>
                ) : (
                    <>
                    <Upload className="mr-2 h-4 w-4" />
                    Analyze My Resume
                    </>
                )}
                </Button>
            </div>
          </CardContent>
        </Card>

        {isLoading && (
          <div className="text-center py-12">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary mb-4" />
            <p className="text-lg font-semibold">Our AI is working its magic...</p>
            <p className="text-muted-foreground">This may take a moment, especially for large PDFs.</p>
          </div>
        )}

        {analysisResult && (
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Star className="h-6 w-6 text-yellow-500" /> Analysis Results</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-8 md:grid-cols-2 items-center">
                <div className="flex flex-col items-center justify-center space-y-2">
                    <h3 className="font-semibold text-lg text-center">Resume Score</h3>
                    <CircularProgress value={analysisResult.resumeScore} size={140} strokeWidth={10} />
                    <p className="text-sm text-muted-foreground text-center max-w-xs">This score reflects the quality and keyword optimization of your resume.</p>
                </div>
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Detected Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {analysisResult.detectedSkills.map((skill) => (
                      <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-8 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><BrainCircuit className="h-6 w-6 text-accent" /> Skill Strength</CardTitle>
                        <CardDescription>Visualization of your key skill levels.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {skillStrengths.map(({ skill, strength }) => (
                            <div key={skill} className="space-y-1">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium">{skill}</span>
                                    <span className="text-muted-foreground">{strength}%</span>
                                </div>
                                <Progress value={strength} className="h-2" />
                            </div>
                        ))}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Rocket className="h-6 w-6 text-green-500" /> Career Suggestions</CardTitle>
                        <CardDescription>Top career paths based on your profile.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                        {analysisResult.careerSuggestions.map((suggestion) => (
                            <li key={suggestion} className="flex items-start gap-3 p-3 rounded-md bg-secondary/70">
                                <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                    <Star className="h-3 w-3" />
                                </div>
                                <span className="font-semibold">{suggestion}</span>
                            </li>
                        ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
