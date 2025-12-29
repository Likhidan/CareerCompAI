import type { AnalyzeResumeAndSuggestCareerOutput } from "@/ai/flows/analyze-resume-and-suggest-career";

export type JobRole = "Data Analyst" | "Backend Developer" | "Machine Learning Engineer" | "NLP Engineer";
export type JobLocation = "Bangalore" | "Chennai" | "Remote";

export type Job = {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: JobLocation;
  description: string;
  applyLink: string;
  role: JobRole;
};

export type CareerRecommendation = {
  role: string;
  relevance: number;
  description: string;
};

export type ResumeAnalysis = AnalyzeResumeAndSuggestCareerOutput & {
  id: string;
  userId: string;
  fileName: string;
  createdAt: Date;
};

export type UserProfile = {
  uid: string;
  email: string | null;
  displayName: string | null;
};
