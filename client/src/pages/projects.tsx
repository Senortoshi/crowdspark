import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ProjectCard from "@/components/projects/project-card";
import EmptyState from "@/components/projects/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import type { Project } from "@shared/schema";
import { projectCategories } from "@shared/schema";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects", selectedCategory !== "all" ? selectedCategory : undefined],
  });

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-transparent relative">
      <div className="starfield-container">
        <div className="stars stars-1"></div>
        <div className="stars stars-2"></div>
        <div className="stars stars-3"></div>
        <div className="stars-twinkle star-twinkle-1"></div>
        <div className="stars-twinkle star-twinkle-2"></div>
        <div className="stars-twinkle star-twinkle-3"></div>
        <div className="stars-twinkle star-twinkle-4"></div>
        <div className="stars-twinkle star-twinkle-5"></div>
        <div className="stars-twinkle star-twinkle-6"></div>
        <div className="stars-twinkle star-twinkle-7"></div>
        <div className="stars-twinkle star-twinkle-8"></div>
        <div className="shooting-star shooting-star-1"></div>
        <div className="shooting-star shooting-star-2"></div>
        <div className="shooting-star shooting-star-3"></div>
        <div className="shooting-star shooting-star-4"></div>
        <div className="shooting-star shooting-star-5"></div>
        <div className="shooting-star shooting-star-6"></div>
      </div>
      <div className="relative z-10">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 starfield-content">
          <h1 className="text-4xl font-bold mb-4">BSV Projects</h1>
          <p className="mb-8">
            Explore innovative BSV projects across different categories and funding stages.
          </p>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {projectCategories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-card rounded-lg h-80 animate-pulse" />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <EmptyState 
            title={searchTerm || selectedCategory !== "all" ? "No Projects Found" : "No Projects Yet"}
            description={
              searchTerm || selectedCategory !== "all" 
                ? "Try adjusting your search or filter criteria." 
                : "Be the first to create an innovative BSV project on our platform."
            }
            actionText="Create Project"
            actionHref="/create-project"
          />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
