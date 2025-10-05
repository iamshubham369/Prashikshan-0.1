


export type Role = "student" | "faculty" | "industry" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl: string;
};

export type Opportunity = {
  id: string;
  title: string;
  company: string;
  type: "Internship" | "Workshop" | "Project";
  description: string;
  requiredSkills: string[];
  postedBy: string; // Industry user ID
  credits?: number | null;
};

export type ApplicationStatus = "Pending" | "Selected" | "Rejected" | "Completed";

export type LogbookEntry = {
    id: string;
    date: string;
    content: string;
}

export type Application = {
  id: string;
  studentId: string;
  opportunityId: string;
  status: ApplicationStatus;
  appliedDate: string;
  logbook: LogbookEntry[];
};

export type Student = User & {
  role: "student";
  department: string;
  skills: string[];
  interests: string[];
  completedWorkshops: number;
  appliedInternships: number;
};

export type Faculty = User & {
  role: "faculty";
  department: string;
};

export type Industry = User & {
  role: "industry";
  companyName: string;
};

export type Admin = User & {
  role: "admin";
};

export type RecommendedOpportunity = Opportunity & {
  skillGap: string[];
  relevanceScore: number;
};

export type BlogPost = {
  title: string;
  category: string;
  href: string;
  image: string;
  description: string;
};

export type Notification = {
  id: string;
  userId: string;
  title: string;
  description: string;
  href: string;
  createdAt: string;
  isRead: boolean;
};
