import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/hero/hero-section";
import ProjectCategories from "@/components/projects/project-categories";
import EmptyState from "@/components/projects/empty-state";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { Project } from "@shared/schema";

export default function Home() {
  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ProjectCategories />
      
      {/* Featured Projects Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Featured Projects</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover innovative BSV projects that are shaping the future of blockchain technology.
            </p>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-card rounded-lg h-64 animate-pulse" />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <EmptyState 
              title="Ready for Amazing Projects"
              description="Our platform is prepared to showcase groundbreaking BSV innovations. Be the first to launch your project here."
              actionText="Submit Your Project"
              actionHref="/create-project"
            />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.slice(0, 6).map((project) => (
                <div key={project.id} className="bg-card rounded-lg overflow-hidden hover-glow border border-border">
                  <div className="h-48 bg-muted flex items-center justify-center">
                    <div className="text-4xl">₿</div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-semibold text-card-foreground">{project.title}</h3>
                      <div className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                        {project.createdAt ? new Date(project.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        }) : 'New'}
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{project.description}</p>
                    
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="text-card-foreground">
                          {project.fundingGoal ? 
                            Math.round((parseFloat(project.fundingRaised || "0") / parseFloat(project.fundingGoal)) * 100) 
                            : 0}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="progress-bar h-2 rounded-full" 
                          style={{ 
                            width: `${project.fundingGoal ? 
                              Math.min(100, (parseFloat(project.fundingRaised || "0") / parseFloat(project.fundingGoal)) * 100) 
                              : 0}%` 
                          }}
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-sm text-muted-foreground">Raised</div>
                        <div className="text-lg font-semibold text-card-foreground">₿{project.fundingRaised || "0"}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Goal</div>
                        <div className="text-lg font-semibold text-card-foreground">₿{project.fundingGoal}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Simple, transparent, and secure. Our platform makes BSV crowdfunding accessible to everyone through a proven 4-stage process.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Submit Your Idea</h3>
              <p className="text-muted-foreground">
                Share your innovative BSV project idea with our community. Provide detailed information about your vision and goals.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Get Community Support</h3>
              <p className="text-muted-foreground">
                Engage with the BSV community, receive feedback, and build support for your project before launching funding.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Receive Funding</h3>
              <p className="text-muted-foreground">
                Once approved, start receiving BSV contributions from investors who believe in your project's potential.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/how-it-works">
              <Button variant="outline" size="lg" className="text-lg px-8 py-3">
                View Complete Guide
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
