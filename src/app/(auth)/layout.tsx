import Link from "next/link";
import { Logo } from "@/components/icons";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
       <div className="mb-6 flex items-center gap-2">
         <Logo className="h-8 w-8 text-primary" />
         <span className="text-2xl font-bold font-headline tracking-tight">CareerConnect</span>
       </div>
      {children}
    </div>
  );
}
