
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 flex flex-col items-center justify-center">
        <div className="container py-8 md:py-12 w-full">
            <div className="mb-8 text-left max-w-7xl mx-auto">
                <Button asChild variant="outline">
                    <Link href="/student">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Dashboard
                    </Link>
                </Button>
            </div>
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-card">
        <p className="text-xs text-muted-foreground">&copy; 2025 Prashikshan. A Hackathon Submission.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="/about" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            About
          </Link>
          <Link href="/faq" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            FAQ
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Contact
          </Link>
          <span className="text-xs text-muted-foreground">v1.0.0</span>
        </nav>
      </footer>
    </div>
  );
}
