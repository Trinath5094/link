export type Resource = {
  id: string;
  title: string;
  url: string;
  category: Category;
  tags: string[];
  progress: Progress;
  timeSpent: number; // in seconds
  createdAt: string;
  summary?: string;
};

export const categories = [
  "YouTube",
  "Blog Post",
  "Tutorial",
  "PDF",
  "Course",
  "Other",
] as const;

export type Category = (typeof categories)[number];

export const progressStatuses = ["Not Started", "In Progress", "Completed"] as const;

export type Progress = (typeof progressStatuses)[number];

export type User = {
    name: string;
    email: string;
    avatar?: string;
};
