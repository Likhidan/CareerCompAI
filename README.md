# CareerCompass AI

CareerCompass AI is a sophisticated web application designed to empower students and job seekers with personalized career guidance. Leveraging cutting-edge AI through Genkit and Gemini models, the platform transforms a simple resume text into a comprehensive professional profile. Users can paste their resumes into the analyzer to receive an immediate quality score, a breakdown of detected technical and soft skills, and actionable improvement suggestions.

Beyond analysis, CareerCompass AI provides tailored career path recommendations. By mapping a user's unique skill set against industry requirements, it suggests roles like Data Analyst, Backend Developer, or Machine Learning Engineer, accompanied by relevance scores and required skill gaps. The platform also features a curated job board where users can filter openings by their recommended roles and preferred locations (Bangalore, Chennai, or Remote). With a modern UI built on Next.js 15, Shadcn UI, and Tailwind CSS, the application offers a seamless dashboard experience, complete with GitHub integration simulations and professional progress visualizations. It represents a "co-pilot" for professional growth, bridging the gap between current skills and future career success.

## Tech Stack

### Frontend
- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/) for a performant, server-side rendered React experience.
- **Library**: [React 19](https://react.dev/) utilizing functional components and modern hooks.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for utility-first styling and [Shadcn UI](https://ui.shadcn.com/) for high-quality, accessible components.
- **Icons**: [Lucide React](https://lucide.dev/) for a consistent and clean icon set.
- **Data Visualization**: [Recharts](https://recharts.org/) for interactive and responsive career metrics charts.

### Backend & AI
- **AI Framework**: [Genkit](https://firebase.google.com/docs/genkit) for building and deploying production-ready AI flows.
- **LLM Models**: [Google AI (Gemini)](https://deepmind.google/technologies/gemini/) for high-performance resume analysis and career reasoning.
- **Database & Auth**: [Firebase](https://firebase.google.com/) for secure user authentication and scalable data storage (currently implemented with a local mock for development agility).
- **Server Environment**: Next.js Server Actions for secure, server-side processing without dedicated API endpoints.

## Key Features

- **AI-Powered Resume Analysis**: Instant feedback on resume quality, skill detection, and improvement tips.
- **Personalized Career Pathing**: Data-driven suggestions for roles like Data Analyst or Backend Developer.
- **Curated Job Board**: Filterable job listings synchronized with recommended career tracks.
- **Interactive Dashboard**: A central hub for career progress, skill visualization, and profile management.
- **GitHub Integration Simulation**: Preview how project activity can enhance a professional profile.

## Getting Started

To run the project locally, follow these steps:

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Start the Next.js development server**:
    ```bash
    npm run dev
    ```

3.  **Start the Genkit AI services**:
    ```bash
    npm run genkit:watch
    ```

Navigate to `http://localhost:9002` to explore the application.
