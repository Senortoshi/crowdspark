import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, DollarSign, Cog, CheckCircle } from "lucide-react";
import { projectCategories } from "@shared/schema";

const categoryIcons = {
  ideas: Lightbulb,
  "funding-required": DollarSign,
  "in-progress": Cog,
  completed: CheckCircle,
};

const categoryColors = {
  ideas: "text-yellow-400",
  "funding-required": "text-green-400",
  "in-progress": "text-blue-400",
  completed: "text-purple-400",
};

export default function ProjectCategories() {
  const { data: categoryStats } = useQuery<{
    ideas: number;
    fundingRequired: number;
    inProgress: number;
    completed: number;
  }>({
    queryKey: ["/api/stats/categories"],
  });

  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-primary mb-4">Project Categories</h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          BSV is a decentralized community-driven project, and our crowdfunding system helps members get involved and proposals get funded.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {projectCategories.map((category) => {
            const Icon = categoryIcons[category.id as keyof typeof categoryIcons];
            const iconColor = categoryColors[category.id as keyof typeof categoryColors];
            const count = categoryStats?.[category.id.replace("-", "") as keyof typeof categoryStats] || 0;
            
            return (
              <Link key={category.id} href={`/projects?category=${category.id}`}>
                <a>
                  <Card className="hover-glow cursor-pointer border border-border h-full">
                    <CardContent className="p-8 text-center h-full flex flex-col">
                      <div className="mb-6">
                        <Icon className={`h-12 w-12 mx-auto ${iconColor}`} />
                      </div>
                      <h3 className="text-xl font-semibold text-card-foreground mb-4">
                        {category.name}
                      </h3>
                      <p className="text-muted-foreground mb-6 flex-grow">
                        {category.description}
                      </p>
                      <div className="text-sm text-muted-foreground">
                        {count} {category.id === "ideas" ? "active ideas" : 
                          category.id === "funding-required" ? "seeking funding" :
                          category.id === "in-progress" ? "in development" : "completed"}
                      </div>
                    </CardContent>
                  </Card>
                </a>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
