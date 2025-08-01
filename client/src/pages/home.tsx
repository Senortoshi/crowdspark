import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/hero/hero-section";
import ProjectCategories from "@/components/projects/project-categories";
import EmptyState from "@/components/projects/empty-state";
import { useQuery } from "@tanstack/react-query";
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
                    <h3 className="text-xl font-semibold text-card-foreground mb-2">{project.title}</h3>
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
      <section className="py-20 bg-card" id="how-it-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Simple, transparent, and secure. Our platform makes BSV crowdfunding accessible to everyone through a proven 4-stage process.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-black">1</span>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Submit Your Idea</h3>
              <p className="text-muted-foreground">
                Start with the "Ideas" category. Share your BSV project concept with detailed description, goals, and timeline.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-black">2</span>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Community Review</h3>
              <p className="text-muted-foreground">
                Get feedback from the BSV community. Refine your proposal based on suggestions before moving to funding stage.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-black">3</span>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Seek Funding</h3>
              <p className="text-muted-foreground">
                Move to "Funding Required" with your refined proposal. Set funding goals and receive BSV contributions from investors.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-black">4</span>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Build & Deliver</h3>
              <p className="text-muted-foreground">
                Progress through "In Progress" to "Completed" stages while delivering milestones to your supporters.
              </p>
            </div>
          </div>

          {/* Detailed Instructions */}
          <div className="bg-background rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-primary mb-6 text-center">Detailed Step-by-Step Guide</h3>
            
            <div className="space-y-6">
              <div className="border-l-4 border-yellow-500 pl-6">
                <h4 className="text-lg font-semibold text-card-foreground mb-2">Step 1: Start with an Idea</h4>
                <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Click "Start a Project" and select "Ideas" category</li>
                  <li>Write a clear title that explains what you're building</li>
                  <li>Describe your project's purpose and how it benefits BSV ecosystem</li>
                  <li>Set a realistic timeline (in weeks) for completion</li>
                  <li>Add your estimated funding goal in BSV</li>
                </ul>
              </div>

              <div className="border-l-4 border-green-500 pl-6">
                <h4 className="text-lg font-semibold text-card-foreground mb-2">Step 2: Gather Community Feedback</h4>
                <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Your idea appears in the "Ideas" section for community discussion</li>
                  <li>Engage with comments and suggestions from other users</li>
                  <li>Refine your project description based on feedback</li>
                  <li>Build a following of potential supporters</li>
                  <li>Update your proposal to address community concerns</li>
                </ul>
              </div>

              <div className="border-l-4 border-blue-500 pl-6">
                <h4 className="text-lg font-semibold text-card-foreground mb-2">Step 3: Launch Funding Campaign</h4>
                <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Move your project to "Funding Required" category</li>
                  <li>Set up project milestones with specific deliverables</li>
                  <li>Share your BSV address for receiving contributions</li>
                  <li>Promote your project to attract investors</li>
                  <li>Provide regular updates on funding progress</li>
                </ul>
              </div>

              <div className="border-l-4 border-purple-500 pl-6">
                <h4 className="text-lg font-semibold text-card-foreground mb-2">Step 4: Execute and Deliver</h4>
                <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Once funded, project moves to "In Progress" status</li>
                  <li>Complete milestones according to your timeline</li>
                  <li>Provide regular progress updates to your supporters</li>
                  <li>Deliver final results and move to "Completed" status</li>
                  <li>Build reputation for future project proposals</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 p-6 bg-card rounded-lg border border-border">
              <h4 className="text-lg font-semibold text-card-foreground mb-3">Important Guidelines</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div>
                  <strong className="text-card-foreground">For Project Creators:</strong>
                  <ul className="mt-2 space-y-1 list-disc list-inside">
                    <li>Be transparent about your goals and timeline</li>
                    <li>Respond promptly to community questions</li>
                    <li>Provide regular project updates</li>
                    <li>Deliver on your promised milestones</li>
                  </ul>
                </div>
                <div>
                  <strong className="text-card-foreground">For Investors:</strong>
                  <ul className="mt-2 space-y-1 list-disc list-inside">
                    <li>Research projects thoroughly before funding</li>
                    <li>Start with small contributions to test creators</li>
                    <li>Engage with project discussions</li>
                    <li>Monitor progress and milestone completion</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
