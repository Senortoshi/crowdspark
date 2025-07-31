import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { Project } from "@shared/schema";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const fundingProgress = project.fundingGoal ? 
    (parseFloat(project.fundingRaised || "0") / parseFloat(project.fundingGoal)) * 100 : 0;

  return (
    <Link href={`/projects/${project.id}`}>
      <a className="block">
        <div className="bg-card rounded-lg overflow-hidden hover-glow border border-border transition-all duration-300">
          <div className="h-48 bg-muted flex items-center justify-center">
            <div className="text-4xl bitcoin-logo">₿</div>
          </div>
          
          <div className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="secondary" className="text-xs">
                {project.category}
              </Badge>
              <Badge 
                variant={project.status === "active" ? "default" : "secondary"}
                className="text-xs"
              >
                {project.status}
              </Badge>
            </div>
            
            <h3 className="text-xl font-semibold text-card-foreground mb-2 line-clamp-2">
              {project.title}
            </h3>
            
            <p className="text-muted-foreground mb-4 line-clamp-3">
              {project.description}
            </p>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Progress</span>
                <span className="text-card-foreground font-medium">
                  {Math.round(fundingProgress)}%
                </span>
              </div>
              <Progress value={Math.min(100, fundingProgress)} className="h-2" />
            </div>
            
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm text-muted-foreground">Raised</div>
                <div className="text-lg font-semibold text-card-foreground">
                  ₿{parseFloat(project.fundingRaised || "0").toFixed(8)}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground">Goal</div>
                <div className="text-lg font-semibold text-card-foreground">
                  ₿{parseFloat(project.fundingGoal).toFixed(8)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </a>
    </Link>
  );
}
