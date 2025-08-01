import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { useLocation } from "wouter";

export default function Community() {
  const [, navigate] = useLocation();

  const handleLaunchProject = () => {
    navigate("/create-project");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-20 starry-bg">
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <span className="star"></span>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-primary mb-6">Welcome to Our Community</h1>
            <p className="text-xl text-muted-foreground">
              The cornerstone of Bitcoin SV's vision
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="bg-card rounded-lg p-8 border border-border">
              <p className="text-lg text-card-foreground leading-relaxed mb-6">
                Welcome to the cornerstone of Bitcoin SV's vision—this very platform. As a member of this community, I'm honored to share a simple truth: <strong>you are already part of something extraordinary.</strong>
              </p>

              <blockquote className="border-l-4 border-primary pl-6 my-8 italic text-muted-foreground">
                "When you grow up, you tend to get told that the world is the way it is... Life can be much broader once you discover one simple fact: Everything around you that you call life was made up by people that were no smarter than you."
                <footer className="text-sm mt-2 font-semibold text-primary">— Steve Jobs</footer>
              </blockquote>

              <p className="text-lg text-card-foreground leading-relaxed mb-6">
                These words resonate with Satoshi Nakamoto's vision, who wrote in 2009:
              </p>

              <blockquote className="border-l-4 border-primary pl-6 my-8 italic text-muted-foreground">
                "I've developed a new open-source P2P e-cash system called Bitcoin. It's completely decentralized, with no central server or trusted parties, because everything is based on crypto proof instead of trust. Give it a try, or take a look at the screenshots and design paper."
                <footer className="text-sm mt-2 font-semibold text-primary">— Satoshi Nakamoto</footer>
              </blockquote>

              <p className="text-lg text-card-foreground leading-relaxed mb-6">
                Like Jobs, Satoshi showed us that ordinary people can build systems to change the world—and this platform is where we carry that torch for BSV.
              </p>

              <p className="text-lg text-card-foreground leading-relaxed mb-6">
                This platform is more than a crowdfunding hub; it's the heartbeat of our collective mission. Whether you're proposing a transformative idea, contributing BSV to fuel a project, or simply exploring the possibilities, your presence strengthens our community. Every action here—every idea shared, every donation made—drives us closer to realizing the full potential of BSV.
              </p>

              <p className="text-lg text-card-foreground leading-relaxed mb-6">
                This isn't about scattered forums or distant groups. <strong className="text-card-foreground">This website is our home.</strong> It's where innovators, builders, and believers in Bitcoin SV unite to create something meaningful. Dive into the projects, share your vision, or support the next breakthrough with BSV.
              </p>

              <blockquote className="border-l-4 border-primary pl-6 my-8 italic text-muted-foreground">
                "Stay Hungry, Stay Foolish."
                <footer className="text-sm mt-2 font-semibold text-primary">— Steve Jobs</footer>
              </blockquote>

              <p className="text-lg text-card-foreground leading-relaxed mb-6">
                Let's remain relentless in our pursuit of progress and fearless in our ambition. This is our community, BSVer, and we're grateful you're here!
              </p>

              <div 
                onClick={handleLaunchProject}
                className="mt-8 p-8 bg-gradient-to-r from-primary/20 to-primary/10 rounded-lg border-2 border-primary hover:border-primary/80 text-center cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
              >
                <h3 className="text-3xl font-bold text-primary mb-4 group-hover:scale-105 transition-transform duration-300">Welcome Home, BSVer</h3>
                <p className="text-lg text-card-foreground font-medium">
                  Together, we're building the future of Bitcoin SV—one project, one contribution, one innovation at a time.
                </p>
                <div className="mt-4 text-primary font-semibold group-hover:text-primary/80 transition-colors duration-300">
                  Click here to launch your project →
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}