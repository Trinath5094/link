import { type Resource } from "./types";

export const mockResources: Resource[] = [
  {
    id: "1",
    title: "Next.js 14 Full Course",
    url: "https://www.youtube.com/watch?v=k_Pk8g_y2uw",
    category: "YouTube",
    tags: ["Next.js", "React", "Web Dev"],
    progress: "Completed",
    timeSpent: 7200, // 2 hours
    createdAt: "2023-10-15T10:00:00Z",
    summary: "A comprehensive guide to Next.js 14, covering App Router, Server Actions, and more."
  },
  {
    id: "2",
    title: "The Ultimate Guide to React Hooks",
    url: "https://blog.example.com/react-hooks-guide",
    category: "Blog Post",
    tags: ["React", "JavaScript"],
    progress: "In Progress",
    timeSpent: 1800, // 30 minutes
    createdAt: "2023-10-20T14:30:00Z",
    summary: "Deep dive into useState, useEffect, useContext and custom hooks."
  },
  {
    id: "3",
    title: "Advanced Tailwind CSS Techniques",
    url: "https://tailwindcss.com/docs",
    category: "Tutorial",
    tags: ["TailwindCSS", "CSS"],
    progress: "Not Started",
    timeSpent: 0,
    createdAt: "2023-11-01T09:00:00Z",
  },
  {
    id: "4",
    title: "Firebase for Beginners PDF",
    url: "https://firebase.google.com/docs/guides",
    category: "PDF",
    tags: ["Firebase", "Database"],
    progress: "In Progress",
    timeSpent: 3600, // 1 hour
    createdAt: "2023-11-05T11:00:00Z",
    summary: "Official documentation getting started with Firebase products."
  },
  {
    id: "5",
    title: "Full-Stack Web Development Course",
    url: "https://www.udemy.com/course/the-web-developer-bootcamp/",
    category: "Course",
    tags: ["Web Dev", "Node.js", "Express"],
    progress: "Completed",
    timeSpent: 180000, // 50 hours
    createdAt: "2023-09-01T18:00:00Z",
  },
    {
    id: "6",
    title: "Understanding Zustand for State Management",
    url: "https://docs.pmnd.rs/zustand/getting-started/introduction",
    category: "Tutorial",
    tags: ["React", "State Management"],
    progress: "Not Started",
    timeSpent: 0,
    createdAt: "2023-11-08T12:00:00Z",
  },
  {
    id: "7",
    title: "How to use Server Actions in Next.js",
    url: "https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations",
    category: "Blog Post",
    tags: ["Next.js", "Server Actions"],
    progress: "Completed",
    timeSpent: 900, // 15 minutes
    createdAt: "2023-11-07T16:45:00Z",
    summary: "A short post on how to implement and use Next.js Server Actions for form submissions and data mutations."
  },
];
