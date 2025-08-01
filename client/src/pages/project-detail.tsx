import { useState } from "react";
import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Calendar, Target, Users, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Project, Funding } from "@shared/schema";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [copySuccess, setCopySuccess] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      toast({
        title: "Address Copied",
        description: "BSV funding address copied to clipboard",
      });
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy address to clipboard",
        variant: "destructive",
      });
    }
  };

  const { data: project, isLoading: projectLoading } = useQuery<Project>({
    queryKey: ["/api/projects", id],
  });

  const { data: funding = [] } = useQuery<Funding[]>({
    queryKey: ["/api/projects", id, "funding"],
    enabled: !!id,
  });

  if (projectLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-card rounded w-1/4" />
            <div className="h-12 bg-card rounded w-3/4" />
            <div className="h-64 bg-card rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-primary mb-4">Project Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The project you're looking for doesn't exist or has been removed.
            </p>
            <Link href="/projects">
              <Button>Browse Projects</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const fundingProgress = project.fundingGoal ? 
    (parseFloat(project.fundingRaised || "0") / parseFloat(project.fundingGoal)) * 100 : 0;
  
  const investorCount = new Set(funding.map(f => f.investorId)).size;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link href="/projects">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Button>
        </Link>

        {/* Project Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="secondary">{project.category}</Badge>
            <Badge variant={project.status === "active" ? "default" : "secondary"}>
              {project.status}
            </Badge>
          </div>
          <h1 className="text-4xl font-bold text-primary mb-4">{project.title}</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Project Image */}
            <div className="aspect-video bg-card rounded-lg flex items-center justify-center">
              <div className="text-6xl bitcoin-logo">₿</div>
            </div>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About This Project</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-wrap">{project.description}</p>
              </CardContent>
            </Card>

            {/* Milestones */}
            {project.milestones && project.milestones.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Project Milestones</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {project.milestones.map((milestone, index) => (
                      <div key={milestone.id} className="flex items-start gap-4 p-4 border border-border rounded-lg">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                          milestone.isCompleted ? 'bg-green-500 text-white' : 'bg-muted text-muted-foreground'
                        }`}>
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-card-foreground">{milestone.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{milestone.description}</p>
                          <p className="text-sm font-medium mt-2">Target: ₿{milestone.targetAmount}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Funding Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Funding Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Progress</span>
                    <span className="text-sm font-medium">{Math.round(fundingProgress)}%</span>
                  </div>
                  <Progress value={fundingProgress} className="h-3" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">₿{project.fundingRaised || "0"}</div>
                    <div className="text-sm text-muted-foreground">Raised</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">₿{project.fundingGoal}</div>
                    <div className="text-sm text-muted-foreground">Goal</div>
                  </div>
                </div>

                {project.status === "active" && (
                  <Button className="w-full" size="lg">
                    Fund This Project
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* BSV Funding Address */}
            {project.fundingAddress && (
              <Card>
                <CardHeader>
                  <CardTitle>BSV Funding Address</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-3 rounded-lg">
                    <div className="flex items-center justify-between">
                      <code className="text-sm font-mono break-all">
                        {project.fundingAddress}
                      </code>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => copyToClipboard(project.fundingAddress)}
                        className="ml-2 flex-shrink-0"
                      >
                        {copySuccess ? (
                          <Check className="h-4 w-4 text-green-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Send BSV directly to this address to fund this project
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Project Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Project Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{investorCount}</div>
                    <div className="text-sm text-muted-foreground">Investors</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{project.timeline} weeks</div>
                    <div className="text-sm text-muted-foreground">Timeline</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{project.category}</div>
                    <div className="text-sm text-muted-foreground">Category</div>
                  </div>
                </div>

                {project.deployerInfo && (
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{project.deployerInfo}</div>
                      <div className="text-sm text-muted-foreground">Contact</div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
