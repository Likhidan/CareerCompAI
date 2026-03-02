# CareerCompass AI - Total Project Overview

## 1. Project Vision
CareerCompass AI is an intelligent career co-pilot designed to bridge the gap between academic learning and professional success. It empowers students and job seekers by transforming static resumes into dynamic career roadmaps using state-of-the-art Generative AI.

## 2. Key Features
- **AI Resume Analyzer**: Users paste their resume text to receive an instant "Resume Score," detected skills list, and actionable improvement tips powered by Gemini 2.5 Flash.
- **Personalized Career Pathing**: The system maps detected skills against industry roles (e.g., Data Analyst, Backend Developer) to provide relevance scores and tailored recommendations.
- **Curated Job Board**: A synchronized job listing service that allows users to filter openings based on their AI-recommended career tracks and preferred locations.
- **Interactive Professional Dashboard**: A central hub featuring progress visualizations, skill strength charts (using Recharts), and quick-access career tools.
- **GitHub Integration Simulation**: A feature that demonstrates how connecting technical activity can enhance a professional profile and skill verification.

## 3. Technical Architecture

### Frontend (The User Experience)
- **Framework**: **Next.js 15 (App Router)** for optimized performance and modern routing.
- **UI Library**: **React 19** utilizing functional components and hooks for a responsive state.
- **Styling**: **Tailwind CSS** for rapid, utility-first styling and **Shadcn UI** for high-quality, accessible components.
- **Data Visualization**: **Recharts** for interactive skill distribution and career relevance charts.
- **Icons**: **Lucide React** for a clean, consistent visual language.

### Backend & AI (The Intelligence)
- **AI Orchestration**: **Genkit** (Firebase's AI framework) to define robust flows for resume parsing and career reasoning.
- **Large Language Model**: **Google AI (Gemini 2.5 Flash)** for high-speed, accurate natural language processing and skill extraction.
- **Database & Authentication**: **Firebase** (Firestore and Firebase Auth) for secure user data management and persistent profile storage.
- **Server Logic**: **Next.js Server Actions** to handle secure AI processing and database mutations without exposing internal API endpoints.

## 4. Design Philosophy
The application follows a "Modern Professional" aesthetic, using a soft purple and blue color palette (defined in HSL variables) to evoke trust and innovation. It prioritizes accessibility (ARIA-compliant components) and responsiveness across all devices.

## 5. Future Roadmap
- Integration with live LinkedIn/GitHub APIs for real-time profile syncing.
- AI-generated cover letters tailored to specific job openings.
- Mock interview simulator using Text-to-Speech (TTS) capabilities.
