import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const BLOG_POSTS = [
  {
    id: 1,
    title: "10 Tips for Creating Effective Business Presentations",
    excerpt: "Learn the essential techniques that will make your next business presentation stand out and engage your audience effectively.",
    category: "Tips & Tricks",
    date: "January 10, 2026",
    readTime: "5 min read",
    image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    id: 2,
    title: "How AI is Transforming Presentation Design",
    excerpt: "Discover how artificial intelligence is revolutionizing the way professionals create and design presentations.",
    category: "Technology",
    date: "January 8, 2026",
    readTime: "7 min read",
    image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
  {
    id: 3,
    title: "The Ultimate Guide to Pitch Deck Creation",
    excerpt: "Everything you need to know about creating a compelling pitch deck that will impress investors and stakeholders.",
    category: "Guides",
    date: "January 5, 2026",
    readTime: "10 min read",
    image: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
  {
    id: 4,
    title: "Design Trends for Presentations in 2026",
    excerpt: "Stay ahead of the curve with these emerging design trends that will dominate presentations this year.",
    category: "Design",
    date: "January 2, 2026",
    readTime: "6 min read",
    image: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  },
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-20 gradient-bg">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              DeckDraft Blog
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Insights, tips, and inspiration for creating better presentations.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              {BLOG_POSTS.map((post) => (
                <Card key={post.id} className="overflow-hidden hover-elevate cursor-pointer" data-testid={`blog-post-${post.id}`}>
                  <div 
                    className="h-48 w-full"
                    style={{ background: post.image }}
                  />
                  <CardContent className="p-6">
                    <Badge variant="secondary" className="mb-3">{post.category}</Badge>
                    <h2 className="text-xl font-bold text-foreground mb-2 line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {post.readTime}
                        </span>
                      </div>
                      <span className="text-primary flex items-center gap-1">
                        Read more <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-muted-foreground">
                More articles coming soon. Stay tuned for updates!
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
