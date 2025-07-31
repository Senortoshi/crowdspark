import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { type Project } from "@shared/schema";
import { Link } from "wouter";
import { ImageIcon } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const fundingGoal = parseFloat(project.fundingGoal || "0");
  const raisedAmount = parseFloat(project.raisedAmount || "0");
  const progressPercent = fundingGoal > 0 ? (raisedAmount / fundingGoal) * 100 : 0;

  return (
    <Link href={`/projects/${project.id}`}>
      <Card className="bg-dark-gray rounded-lg overflow-hidden hover-glow border border-gray-800 cursor-pointer">
        <div className="h-48 bg-gray-700 flex items-center justify-center">
          <ImageIcon className="w-12 h-12 text-gray-500" />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
          <p className="text-gray-400 mb-4 line-clamp-3">
            {project.description}
          </p>
          
          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">Progress</span>
              <span className="text-white">{Math.round(progressPercent)}%</span>
            </div>
            <Progress value={progressPercent} className="w-full h-2" />
          </div>
          
          <div className="flex justify-between items-center">
            <div>
              <div className="text-sm text-gray-400">Raised</div>
              <div className="text-lg font-semibold text-white">₿{raisedAmount}</div>
            </div>
            <div>
              <div className="text-sm text-gray-400">Goal</div>
              <div className="text-lg font-semibold text-white">₿{fundingGoal}</div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
