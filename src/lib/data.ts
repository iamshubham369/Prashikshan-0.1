
import type { Student, Faculty, Industry, Admin, Opportunity, Application, RecommendedOpportunity } from "@/lib/types";

export const users: (Student | Faculty | Industry | Admin)[] = [
  {
    id: "user-1",
    name: "Aanya Sharma",
    email: "aanya.sharma@example.com",
    role: "student",
    avatarUrl: "https://i.pravatar.cc/150?u=aanya-sharma",
    department: "Computer Science",
    skills: ["Python", "React", "Node.js", "SQL"],
    interests: ["AI/ML", "Web Development", "Data Science"],
    completedWorkshops: 3,
    appliedInternships: 5,
  },
  {
    id: "user-2",
    name: "Dr. Vikram Rao",
    email: "vikram.rao@example.com",
    role: "faculty",
    avatarUrl: "https://i.pravatar.cc/150?u=vikram-rao",
    department: "Computer Science",
  },
  {
    id: "user-3",
    name: "Priya Singh",
    email: "priya.singh@techcorp.com",
    role: "industry",
    avatarUrl: "https://i.pravatar.cc/150?u=priya-singh",
    company: "TechCorp",
  },
  {
    id: "user-4",
    name: "Admin User",
    email: "admin@careerconnect.com",
    role: "admin",
    avatarUrl: "https://i.pravatar.cc/150?u=admin-user",
  },
   {
    id: "user-5",
    name: "Rohan Verma",
    email: "rohan.verma@example.com",
    role: "student",
    avatarUrl: "https://i.pravatar.cc/150?u=rohan-verma",
    department: "Electrical Engineering",
    skills: ["C++", "VHDL", "MATLAB"],
    interests: ["Embedded Systems", "Robotics"],
    completedWorkshops: 2,
    appliedInternships: 2,
  },
  {
    id: "user-6",
    name: "Sunita Patel",
    email: "sunita.patel@example.com",
    role: "faculty",
    avatarUrl: "https://i.pravatar.cc/150?u=sunita-patel",
    department: "Electrical Engineering",
  },
   {
    id: "user-7",
    name: "Karan Johar",
    email: "karan.johar@innovatech.com",
    role: "industry",
    avatarUrl: "https://i.pravatar.cc/150?u=karan-johar",
    company: "InnovaTech",
  },
  {
    id: "user-8",
    name: "Aditi Reddy",
    email: "aditi.reddy@example.com",
    role: "student",
    avatarUrl: "https://i.pravatar.cc/150?u=aditi-reddy",
    department: "Computer Science",
    skills: ["Java", "Spring Boot", "MySQL"],
    interests: ["Backend Development", "Cloud Computing"],
    completedWorkshops: 4,
    appliedInternships: 3,
  },
  {
    id: "user-9",
    name: "Siddharth Kumar",
    email: "siddharth.kumar@example.com",
    role: "student",
    avatarUrl: "https://i.pravatar.cc/150?u=siddharth-kumar",
    department: "Computer Science",
    skills: ["JavaScript", "Vue.js", "Firebase"],
    interests: ["Frontend Development", "Mobile Apps"],
    completedWorkshops: 1,
    appliedInternships: 4,
  },
  {
    id: "user-10",
    name: "Meera Iyer",
    email: "meera.iyer@example.com",
    role: "student",
    avatarUrl: "https://i.pravatar.cc/150?u=meera-iyer",
    department: "Computer Science",
    skills: ["Python", "Pandas", "Tableau"],
    interests: ["Data Visualization", "Business Intelligence"],
    completedWorkshops: 5,
    appliedInternships: 2,
  },
  {
    id: "user-11",
    name: "Arjun Mehta",
    email: "arjun.mehta@example.com",
    role: "student",
    avatarUrl: "https://i.pravatar.cc/150?u=arjun-mehta",
    department: "Computer Science",
    skills: ["Go", "Kubernetes", "AWS"],
    interests: ["DevOps", "Site Reliability Engineering"],
    completedWorkshops: 2,
    appliedInternships: 6,
  },
  {
    id: "user-12",
    name: "Diya Gupta",
    email: "diya.gupta@example.com",
    role: "student",
    avatarUrl: "https://i.pravatar.cc/150?u=diya-gupta",
    department: "Computer Science",
    skills: ["Swift", "iOS Development", "Core Data"],
    interests: ["Mobile Apps", "UI/UX Design"],
    completedWorkshops: 3,
    appliedInternships: 1,
  },
];

export const opportunities: Opportunity[] = [
  {
    id: "opp-1",
    title: "Frontend Developer Intern",
    company: "TechCorp",
    type: "Internship",
    description: "Join our dynamic team to build and maintain our next-generation web applications using React and TypeScript. You will collaborate with UI/UX designers and backend engineers to deliver high-quality features.",
    requiredSkills: ["React", "TypeScript", "CSS", "HTML"],
    postedBy: "user-3",
  },
  {
    id: "opp-2",
    title: "AI/ML Workshop",
    company: "DataDriven Inc.",
    type: "Workshop",
    description: "A comprehensive 2-day workshop on the fundamentals of Machine Learning, including hands-on projects with popular libraries like TensorFlow and Scikit-learn.",
    requiredSkills: ["Python", "Machine Learning"],
    postedBy: "user-7",
  },
  {
    id: "opp-3",
    title: "Backend Engineering Project",
    company: "InnovaTech",
    type: "Project",
    description: "Design and implement a scalable microservices architecture for our new e-commerce platform using Node.js, Express, and Docker.",
    requiredSkills: ["Node.js", "Docker", "Microservices", "REST APIs"],
    postedBy: "user-7",
  },
  {
    id: "opp-4",
    title: "Data Scientist Intern",
    company: "Analytics Co",
    type: "Internship",
    description: "Work with our data science team to analyze large datasets, build predictive models, and generate insights to drive business decisions. Experience with data visualization tools is a plus.",
    requiredSkills: ["Python", "SQL", "Data Analysis", "Machine Learning"],
    postedBy: "user-3",
  },
  {
    id: "opp-5",
    title: "Embedded Systems Intern",
    company: "Gadgetron",
    type: "Internship",
    description: "Develop firmware for our new line of IoT devices. You will work with microcontrollers, C++, and real-time operating systems.",
    requiredSkills: ["C++", "Embedded Systems", "RTOS"],
    postedBy: "user-7"
  },
  {
    id: "opp-6",
    title: "TypeScript for Beginners",
    company: "CodeAcademy",
    type: "Workshop",
    description: "Learn the fundamentals of TypeScript, a statically typed superset of JavaScript that enhances code quality and developer productivity.",
    requiredSkills: ["TypeScript", "JavaScript"],
    postedBy: "user-3"
  }
];

export const applications: Application[] = [
  { id: "app-1", studentId: "user-1", opportunityId: "opp-1", status: "Pending", appliedDate: "2024-05-20" },
  { id: "app-2", studentId: "user-1", opportunityId: "opp-4", status: "Selected", appliedDate: "2024-05-18" },
  { id: "app-3", studentId: "user-5", opportunityId: "opp-5", status: "Rejected", appliedDate: "2024-05-15" },
];

export const recommendedOpportunities: RecommendedOpportunity[] = [
    {
        id: "opp-1",
        title: "Frontend Developer Intern",
        company: "TechCorp",
        type: "Internship",
        description: "Join our dynamic team to build and maintain our next-generation web applications using React and TypeScript. You will collaborate with UI/UX designers and backend engineers to deliver high-quality features.",
        requiredSkills: ["React", "TypeScript", "CSS", "HTML"],
        postedBy: "user-3",
        skillGap: ["TypeScript", "CSS"],
        relevanceScore: 92,
    },
    {
        id: "opp-4",
        title: "Data Scientist Intern",
        company: "Analytics Co",
        type: "Internship",
        description: "Work with our data science team to analyze large datasets, build predictive models, and generate insights to drive business decisions. Experience with data visualization tools is a plus.",
        requiredSkills: ["Python", "SQL", "Data Analysis", "Machine Learning"],
        postedBy: "user-3",
        skillGap: ["Data Analysis"],
        relevanceScore: 88,
    },
    {
        id: "opp-3",
        title: "Backend Engineering Project",
        company: "InnovaTech",
        type: "Project",
        description: "Design and implement a scalable microservices architecture for our new e-commerce platform using Node.js, Express, and Docker.",
        requiredSkills: ["Node.js", "Docker", "Microservices", "REST APIs"],
        postedBy: "user-7",
        skillGap: ["Microservices", "Docker", "REST APIs"],
        relevanceScore: 75,
    }
];

export const getStudent = (id: string) => users.find(u => u.id === id && u.role === 'student') as Student | undefined;
export const getFaculty = (id: string) => users.find(u => u.id === id && u.role === 'faculty') as Faculty | undefined;
export const getIndustry = (id: string) => users.find(u => u.id === id && u.role === 'industry') as Industry | undefined;
export const getAdmin = (id: string) => users.find(u => u.id === id && u.role === 'admin') as Admin | undefined;

export const getStudentsByDepartment = (department: string) => users.filter(u => u.role === 'student' && (u as Student).department === department) as Student[];

export const getOpportunity = (id:string) => opportunities.find(o => o.id === id);
