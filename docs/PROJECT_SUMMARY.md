# CareerCompass AI - Project Summary

## Overview
CareerCompass AI is a sophisticated web application designed to empower students and job seekers with personalized career guidance. Leveraging cutting-edge AI through Genkit and Gemini models, the platform transforms a simple resume text into a comprehensive professional profile. Users can paste their resumes into the analyzer to receive an immediate quality score, a breakdown of detected technical and soft skills, and actionable improvement suggestions.

Beyond analysis, CareerCompass AI provides tailored career path recommendations. By mapping a user's unique skill set against industry requirements, it suggests roles like Data Analyst, Backend Developer, or Machine Learning Engineer, accompanied by relevance scores and required skill gaps. The platform also features a curated job board where users can filter openings by their recommended roles and preferred locations (Bangalore, Chennai, or Remote). With a modern UI built on Next.js 15, Shadcn UI, and Tailwind CSS, the application offers a seamless dashboard experience, complete with GitHub integration simulations and progress visualizations. It represents a "co-pilot" for professional growth, bridging the gap between current skills and future career success.

## Technical Architecture

### Frontend
- **Framework**: Next.js 15 (App Router) for high performance and SEO.
- **Library**: React 19 for building interactive UI components.
- **Styling**: Tailwind CSS for utility-first styling and Shadcn UI for accessible, professional components.
- **Icons**: Lucide React for a consistent icon set.
- **Data Visualization**: Recharts for interactive career metrics and skill charts.

### Backend & AI
- **AI Framework**: Genkit for orchestrating AI flows and model interactions.
- **LLM Models**: Google AI (Gemini 2.5 Flash) for resume parsing, skill extraction, and career reasoning.
- **Database & Auth**: Firebase for secure user authentication and scalable data storage (Firestore).
- **Server Logic**: Next.js Server Actions for secure, server-side processing without traditional API endpoints.
