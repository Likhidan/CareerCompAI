# CareerCompass AI

CareerCompass AI is a sophisticated web application designed to empower students and job seekers with personalized career guidance. Leveraging cutting-edge AI through Genkit and Gemini models, the platform transforms a simple resume text into a comprehensive professional profile.

## Key Features

- **AI-Powered Resume Analysis**: Users can paste their resumes into the analyzer to receive an immediate quality score, a breakdown of detected technical and soft skills, and actionable improvement suggestions.
- **Tailored Career Path Recommendations**: By mapping a user's unique skill set against industry requirements, the platform suggests roles like Data Analyst, Backend Developer, or Machine Learning Engineer, accompanied by relevance scores and required skill gaps.
- **Curated Job Board**: A dedicated job board allows users to filter openings by their recommended roles and preferred locations (Bangalore, Chennai, or Remote).
- **Interactive Dashboard**: A modern UI offering a seamless experience, complete with GitHub integration simulations and professional progress visualizations.
- **Secure Authentication**: Built-in signup and login flows to protect user profiles and history.

## Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **AI Backend**: [Genkit](https://firebase.google.com/docs/genkit) with Google AI (Gemini)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Authentication**: Firebase-ready architecture (currently using local mock for prototyping)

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
