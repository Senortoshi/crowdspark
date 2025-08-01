import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-primary mb-6">How It Works</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Simple, transparent, and secure. Our platform makes BSV crowdfunding accessible to everyone through a proven 4-stage process.
          </p>
          <Link href="/create-project">
            <Button size="lg" className="text-lg px-8 py-3">
              Start Your Project
            </Button>
          </Link>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        </div>
      </section>

      {/* Detailed Instructions */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-12 text-center">Detailed Step-by-Step Guide</h2>
          
          <div className="space-y-8">
            <div className="border-l-4 border-yellow-500 pl-6">
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Step 1: Start with an Idea</h3>
              <ul className="text-muted-foreground space-y-2 list-disc list-inside">
                <li>Click "Start a Project" and select "Ideas" category</li>
                <li>Write a clear title that explains what you're building</li>
                <li>Describe your project's purpose and how it benefits BSV ecosystem</li>
                <li>Set a realistic timeline (in weeks) for completion</li>
                <li>Add your estimated funding goal in BSV</li>
              </ul>
            </div>

            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Step 2: Gather Community Feedback</h3>
              <ul className="text-muted-foreground space-y-2 list-disc list-inside">
                <li>Your idea appears in the "Ideas" section for community discussion</li>
                <li>Engage with comments and suggestions from other users</li>
                <li>Refine your project description based on feedback</li>
                <li>Build a following of potential supporters</li>
                <li>Update your proposal to address community concerns</li>
              </ul>
            </div>

            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Step 3: Launch Funding Campaign</h3>
              <ul className="text-muted-foreground space-y-2 list-disc list-inside">
                <li>Move your project to "Funding Required" category</li>
                <li>Set up project milestones with specific deliverables</li>
                <li>Share your BSV address for receiving contributions</li>
                <li>Promote your project to attract investors</li>
                <li>Provide regular updates on funding progress</li>
              </ul>
            </div>

            <div className="border-l-4 border-purple-500 pl-6">
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Step 4: Execute and Deliver</h3>
              <ul className="text-muted-foreground space-y-2 list-disc list-inside">
                <li>Once funded, project moves to "In Progress" status</li>
                <li>Complete milestones according to your timeline</li>
                <li>Provide regular progress updates to your supporters</li>
                <li>Deliver final results and move to "Completed" status</li>
                <li>Build reputation for future project proposals</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Guidelines Section */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">Important Guidelines</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-background rounded-lg p-6 border border-border">
              <h3 className="text-xl font-semibold text-card-foreground mb-4">For Project Creators</h3>
              <ul className="text-muted-foreground space-y-2 list-disc list-inside">
                <li>Be transparent about your goals and timeline</li>
                <li>Respond promptly to community questions</li>
                <li>Provide regular project updates</li>
                <li>Deliver on your promised milestones</li>
                <li>Engage actively with your supporters</li>
                <li>Set realistic funding goals</li>
              </ul>
            </div>
            
            <div className="bg-background rounded-lg p-6 border border-border">
              <h3 className="text-xl font-semibold text-card-foreground mb-4">For Investors</h3>
              <ul className="text-muted-foreground space-y-2 list-disc list-inside">
                <li>Research projects thoroughly before funding</li>
                <li>Start with small contributions to test creators</li>
                <li>Engage with project discussions</li>
                <li>Monitor progress and milestone completion</li>
                <li>Provide constructive feedback</li>
                <li>Support promising BSV innovations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-t from-background to-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join the BSV crowdfunding community and help bring innovative projects to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/create-project">
              <Button size="lg" className="text-lg px-8 py-3">
                Start a Project
              </Button>
            </Link>
            <Link href="/projects">
              <Button variant="outline" size="lg" className="text-lg px-8 py-3">
                Browse Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}