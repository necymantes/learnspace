export type Lesson = {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
};

export type Course = {
  id: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  lessons: Lesson[];
};

export const courses: Course[] = [
  {
    id: "web-dev-fundamentals",
    title: "Web Development Fundamentals",
    level: "Beginner",
    description:
      "Build your first pages with HTML, CSS and JavaScript, then ship them to the web.",
    lessons: [
      { id: "l1", title: "How the web works", duration: "12 min", completed: true },
      { id: "l2", title: "HTML structure and semantics", duration: "18 min", completed: true },
      { id: "l3", title: "CSS layout with Flexbox", duration: "24 min", completed: false },
      { id: "l4", title: "Responsive design basics", duration: "20 min", completed: false },
      { id: "l5", title: "JavaScript essentials", duration: "30 min", completed: false },
      { id: "l6", title: "DOM and events", duration: "26 min", completed: false },
    ],
  },
  {
    id: "react-modern-js",
    title: "React & Modern JavaScript",
    level: "Intermediate",
    description:
      "Components, hooks, state and routing — the toolkit behind the app you're building.",
    lessons: [
      { id: "l1", title: "ES modules and modern syntax", duration: "15 min", completed: true },
      { id: "l2", title: "Components and props", duration: "22 min", completed: true },
      { id: "l3", title: "State and the useState hook", duration: "25 min", completed: true },
      { id: "l4", title: "Effects and the useEffect hook", duration: "28 min", completed: true },
      { id: "l5", title: "Hooks and state", duration: "24 min", completed: false },
      { id: "l6", title: "Lists, keys and forms", duration: "26 min", completed: false },
      { id: "l7", title: "Routing with React Router", duration: "30 min", completed: false },
    ],
  },
  {
    id: "ui-design-basics",
    title: "UI Design Basics",
    level: "Beginner",
    description:
      "Type, colour, spacing and hierarchy — the small decisions that make an interface feel calm.",
    lessons: [
      { id: "l1", title: "Visual hierarchy", duration: "14 min", completed: true },
      { id: "l2", title: "Choosing type scales", duration: "16 min", completed: false },
      { id: "l3", title: "Colour and contrast", duration: "20 min", completed: false },
      { id: "l4", title: "Spacing systems", duration: "18 min", completed: false },
    ],
  },
];
