

import type { Student, Faculty, Industry, Admin, Opportunity, Application, RecommendedOpportunity, BlogPost, Notification } from "@/lib/types";

export const users: (Student | Faculty | Industry | Admin)[] = [
  {
    id: "user-1",
    name: "Aanya Sharma",
    email: "aanya.sharma@example.com",
    role: "student",
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=aanya-sharma",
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
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=vikram-rao",
    department: "Computer Science",
  },
  {
    id: "user-3",
    name: "Priya Singh",
    email: "priya.singh@techcorp.com",
    role: "industry",
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=priya-singh",
    company: "TechCorp",
  },
  {
    id: "user-4",
    name: "Admin User",
    email: "admin@prashikshan.com",
    role: "admin",
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=admin-user",
  },
   {
    id: "user-5",
    name: "Rohan Verma",
    email: "rohan.verma@example.com",
    role: "student",
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=rohan-verma",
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
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=sunita-patel",
    department: "Electrical Engineering",
  },
   {
    id: "user-7",
    name: "Karan Johar",
    email: "karan.johar@innovatech.com",
    role: "industry",
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=karan-johar",
    company: "InnovaTech",
  },
  {
    id: "user-8",
    name: "Aditi Reddy",
    email: "aditi.reddy@example.com",
    role: "student",
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=aditi-reddy",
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
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=siddharth-kumar",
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
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=meera-iyer",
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
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=arjun-mehta",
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
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=diya-gupta",
    department: "Computer Science",
    skills: ["Swift", "iOS Development", "Core Data"],
    interests: ["Mobile Apps", "UI/UX Design"],
    completedWorkshops: 3,
    appliedInternships: 1,
  },
  {
    id: "user-13",
    name: "Aarav Singh",
    email: "aarav.singh@example.com",
    role: "student",
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=aarav-singh",
    department: "Computer Science",
    skills: ["React Native", "Firebase", "GraphQL"],
    interests: ["Mobile Development", "Startups"],
    completedWorkshops: 2,
    appliedInternships: 3,
  },
  {
    id: "user-14",
    name: "Ishika Patel",
    email: "ishika.patel@example.com",
    role: "student",
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=ishika-patel",
    department: "Computer Science",
    skills: ["Angular", "TypeScript", "RxJS"],
    interests: ["Enterprise Applications", "Frontend Architecture"],
    completedWorkshops: 4,
    appliedInternships: 4,
  },
  {
    id: "user-15",
    name: "Vihaan Reddy",
    email: "vihaan.reddy@example.com",
    role: "student",
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=vihaan-reddy",
    department: "Computer Science",
    skills: ["Django", "Python", "PostgreSQL"],
    interests: ["Web Development", "Backend Systems"],
    completedWorkshops: 1,
    appliedInternships: 2,
  },
  {
    id: "user-16",
    name: "Anika Gupta",
    email: "anika.gupta@example.com",
    role: "student",
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=anika-gupta",
    department: "Computer Science",
    skills: ["C#", ".NET", "Azure"],
    interests: ["Cloud Computing", "Game Development"],
    completedWorkshops: 6,
    appliedInternships: 3,
  },
  {
    id: "user-17",
    name: "Kabir Sharma",
    email: "kabir.sharma@example.com",
    role: "student",
    avatarUrl: "https://api.dicebear.com/8.x/bottts/svg?seed=kabir-sharma",
    department: "Computer Science",
    skills: ["Kotlin", "Android", "Jetpack Compose"],
    interests: ["Mobile Development", "Android Apps"],
    completedWorkshops: 3,
    appliedInternships: 1,
  }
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
    credits: 3,
  },
  {
    id: "opp-2",
    title: "AI/ML Workshop",
    company: "DataDriven Inc.",
    type: "Workshop",
    description: "A comprehensive 2-day workshop on the fundamentals of Machine Learning, including hands-on projects with popular libraries like TensorFlow and Scikit-learn.",
    requiredSkills: ["Python", "Machine Learning"],
    postedBy: "user-7",
    credits: 1,
  },
  {
    id: "opp-3",
    title: "Backend Engineering Project",
    company: "InnovaTech",
    type: "Project",
    description: "Design and implement a scalable microservices architecture for our new e-commerce platform using Node.js, Express, and Docker.",
    requiredSkills: ["Node.js", "Docker", "Microservices", "REST APIs"],
    postedBy: "user-7",
    credits: 2,
  },
  {
    id: "opp-4",
    title: "Data Scientist Intern",
    company: "Analytics Co",
    type: "Internship",
    description: "Work with our data science team to analyze large datasets, build predictive models, and generate insights to drive business decisions. Experience with data visualization tools is a plus.",
    requiredSkills: ["Python", "SQL", "Data Analysis", "Machine Learning"],
    postedBy: "user-3",
    credits: 3,
  },
  {
    id: "opp-5",
    title: "Embedded Systems Intern",
    company: "Gadgetron",
    type: "Internship",
    description: "Develop firmware for our new line of IoT devices. You will work with microcontrollers, C++, and real-time operating systems.",
    requiredSkills: ["C++", "Embedded Systems", "RTOS"],
    postedBy: "user-7",
    credits: 3,
  },
  {
    id: "opp-6",
    title: "TypeScript for Beginners",
    company: "CodeAcademy",
    type: "Workshop",
    description: "Learn the fundamentals of TypeScript, a statically typed superset of JavaScript that enhances code quality and developer productivity.",
    requiredSkills: ["TypeScript", "JavaScript"],
    postedBy: "user-3",
    credits: 1,
  }
];

export const applications: Application[] = [
  { id: "app-1", studentId: "user-1", opportunityId: "opp-1", status: "Pending", appliedDate: "2024-05-20", logbook: [] },
  { id: "app-2", studentId: "user-1", opportunityId: "opp-4", status: "Selected", appliedDate: "2024-05-18", logbook: [{ id: 'log-1', date: "2024-06-01", content: "Onboarded with the data science team and received project brief." }] },
  { id: "app-3", studentId: "user-5", opportunityId: "opp-5", status: "Rejected", appliedDate: "2024-05-15", logbook: [] },
  { id: "app-4", studentId: "user-1", opportunityId: "opp-2", status: "Completed", appliedDate: "2024-05-22", logbook: [] },
  { id: "app-5", studentId: "user-1", opportunityId: "opp-3", status: "Pending", appliedDate: "2024-05-23", logbook: [] },
  { id: "app-6", studentId: "user-1", opportunityId: "opp-6", status: "Selected", appliedDate: "2024-05-24", logbook: [] },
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
        credits: 3,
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
        credits: 3,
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
        credits: 2,
        skillGap: ["Microservices", "Docker", "REST APIs"],
        relevanceScore: 75,
    }
];

export const blogPosts: BlogPost[] = [
    {
        title: "5 Tips for Nailing Your Virtual Interview",
        category: "Career Advice",
        href: "/blog/5-tips-for-nailing-your-virtual-interview",
        image: "https://picsum.photos/seed/blog1/600/400",
        description: "Virtual interviews are the new norm. Here's how to make a great impression and land your dream job."
    },
    {
        title: "The Top In-Demand Tech Skills for 2025",
        category: "Industry Trends",
        href: "/blog/the-top-in-demand-tech-skills-for-2025",
        image: "https://picsum.photos/seed/blog2/600/400",
        description: "The tech landscape is always evolving. Stay ahead of the curve with these in-demand skills."
    },
    {
        title: "How to Leverage AI in Your Job Search",
        category: "Technology",
        href: "/blog/how-to-leverage-ai-in-your-job-search",
        image: "https://picsum.photos/seed/blog3/600/400",
        description: "AI is a powerful tool that can revolutionize your job search. Learn how to use it to your advantage."
    },
    {
        title: "Why You Need to Tailor Your Resume (And How to Do It)",
        category: "Career Advice",
        href: "/blog/tailor-your-resume",
        image: "https://picsum.photos/seed/resume-tailor/600/400",
        description: "Stand out from the crowd by tailoring your resume for each specific job application."
    },
    {
        title: "How to Write a Cover Letter That Gets Noticed",
        category: "Career Advice",
        href: "/blog/write-a-strong-cover-letter",
        image: "https://picsum.photos/seed/cover-letter/600/400",
        description: "Your cover letter is your chance to tell your story. Make it count with these expert tips."
    },
    {
        title: "How to Prepare for Your Next Interview",
        category: "Interviews",
        href: "/blog/prepare-for-interviews",
        image: "https://picsum.photos/seed/interview-prep/600/400",
        description: "Preparation is key to a successful interview. Follow these steps to feel confident and ready."
    }
];

export const notifications: Notification[] = [
    // Student Notifications (user-1)
    { id: 'notif-1', userId: 'user-1', title: 'New Recommendation!', description: 'Dr. Rao recommended you for the Frontend Developer role.', href: '/student/recommendations', createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(), isRead: false },
    { id: 'notif-2', userId: 'user-1', title: 'Application Update', description: 'Your application for Data Scientist was selected!', href: '/student/applications', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), isRead: false },
    { id: 'notif-3', userId: 'user-1', title: 'Workshop Reminder', description: 'Your AI/ML Workshop starts tomorrow.', href: '/student/applications', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), isRead: true },

    // Faculty Notifications (user-2)
    { id: 'notif-4', userId: 'user-2', title: 'New Application', description: 'Aanya Sharma applied for the Frontend Developer internship.', href: '/faculty/student/user-1', createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), isRead: false },
    { id: 'notif-5', userId: 'user-2', title: 'Student Milestone', description: 'Rohan Verma completed an Embedded Systems project.', href: '/faculty/student/user-5', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), isRead: true },
    
    // Industry Notifications (user-3)
    { id: 'notif-6', userId: 'user-3', title: 'New Applicant', description: 'You have a new applicant for the Frontend Developer Intern role.', href: '/industry/applications', createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(), isRead: false },
    { id: 'notif-7', userId: 'user-3', title: 'New Student Match', description: 'Aditi Reddy is a 95% match for your Backend Project.', href: '/industry/matches', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), isRead: true },

    // Admin Notifications (user-4)
    { id: 'notif-8', userId: 'user-4', title: 'New User Signup', description: 'A new student, Kabir Sharma, has joined the platform.', href: '/admin/users', createdAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(), isRead: false },
    { id: 'notif-9', userId: 'user-4', title: 'New Opportunity Posted', description: 'InnovaTech posted a new opportunity: Backend Engineering Project.', href: '/admin/opportunities', createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(), isRead: true },
];


export const getStudent = (id: string) => users.find(u => u.id === id && u.role === 'student') as Student | undefined;
export const getFaculty = (id: string) => users.find(u => u.id === id && u.role === 'faculty') as Faculty | undefined;
export const getIndustry = (id: string) => users.find(u => u.id === id && u.role === 'industry') as Industry | undefined;
export const getAdmin = (id: string) => users.find(u => u.id === id && u.role === 'admin') as Admin | undefined;

export const getStudentsByDepartment = (department: string) => users.filter(u => u.role === 'student' && (u as Student).department === department) as Student[];

export const getOpportunity = (id:string) => opportunities.find(o => o.id === id);
export const getApplication = (id:string) => applications.find(a => a.id === id);
