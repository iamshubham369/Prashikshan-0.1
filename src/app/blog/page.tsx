
import { PageHeader } from "@/components/shared/page-header";
import { blogPosts } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function BlogIndexPage() {
    return (
        <div className="text-center">
            <PageHeader
                title="Learning Hub"
                description="Stay ahead with the latest trends, tips, and news from our career experts."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
                {blogPosts.map((post) => (
                    <Link key={post.title} href={post.href} className="group block">
                        <Card className="h-full flex flex-col overflow-hidden transition-transform duration-300 ease-in-out group-hover:scale-105 group-hover:shadow-lg">
                             <div className="relative w-full h-48">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover"
                                />
                            </div>
                            <CardHeader>
                                <Badge variant="secondary" className="w-fit mb-2">{post.category}</Badge>
                                <CardTitle className="font-headline text-lg">{post.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <CardDescription>{post.description}</CardDescription>
                            </CardContent>
                             <div className="p-6 pt-0">
                                <span className="flex items-center text-sm font-semibold text-primary">
                                Read More <ArrowRight className="ml-2 h-4 w-4" />
                                </span>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}
