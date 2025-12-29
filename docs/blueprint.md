# **App Name**: CareerCompass AI

## Core Features:

- Firebase Authentication: Implement user authentication with Email/Password and optional Google Sign-In, with protected routes.
- Resume PDF Upload and Storage: Allow users to upload their resume PDFs, which are stored in Firebase Storage.
- Resume Analysis and Skill Detection: Process the resume to extract text, identify skills, visualize skill strength, and provide an overall resume score. The job title is decided using AI and reasoning: the job titles found will incorporate skills extracted from the resume with external career path information using a tool.
- Career Recommendation Engine: Recommend top 3 career paths based on detected skills, displaying relevance percentage for each role.
- Job Openings Board: Display job openings based on user-selected location and job role. Each job posting includes title, company, location, description, and a dummy application link.
- Interactive Dashboard: Provide a dashboard that shows a welcome message with the user's name, resume score, top skills, recommended career path, and quick navigation buttons.
- Profile Management: User profile page to display user details, uploaded resumes, and analysis history, along with a logout option.
- Firestore Integration: Persist user data, resume analysis results, detected skills, and career recommendations using Firestore.

## Style Guidelines:

- Primary color: Strong purple (#9D4EDD), contributing to a modern, energetic look.
- Background color: Very light purple (#F5EEFF), to reinforce a technological theme while providing contrast for foreground elements.
- Accent color: Blue (#59A5F3) for CTAs and highlights, such as buttons and progress bars.
- Body and headline font: 'Inter', a sans-serif typeface providing a clean, professional appearance.
- Use modern, minimalist icons from a library like FontAwesome or Material Icons.
- Responsive layout design using CSS Grid and Flexbox, with a clear, intuitive structure that adapts to different screen sizes.
- Use subtle animations and transitions to improve user experience (e.g., page transitions, loading indicators).