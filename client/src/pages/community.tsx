import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export default function Community() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-20">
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
                "I've developed a new open-source P2P e-cash system called Bitcoin. It's completely decentralized, with no central server or trusted parties, because everything is based on crypto proof instead of trust."
                <footer className="text-sm mt-2 font-semibold text-primary">— Satoshi Nakamoto, 2009</footer>
              </blockquote>

              <p className="text-lg text-card-foreground leading-relaxed mb-6">
                Like Jobs, Satoshi showed us that ordinary people can build systems to change the world—and this platform is where we carry that torch for BSV.
              </p>

              <p className="text-lg text-card-foreground leading-relaxed mb-6">
                This platform is more than a crowdfunding hub; it's the heartbeat of our collective mission. Whether you're proposing a transformative idea, contributing BSV to fuel a project, or simply exploring the possibilities, your presence strengthens our community. Every action here—every idea shared, every donation made—drives us closer to realizing the full potential of BSV.
              </p>

              <p className="text-lg text-card-foreground leading-relaxed mb-6">
                This isn't about scattered forums or distant groups. <strong>This website is our home.</strong> It's where innovators, builders, and believers in Bitcoin SV unite to create something meaningful. Dive into the projects, share your vision, or support the next breakthrough with BSV.
              </p>

              <blockquote className="border-l-4 border-primary pl-6 my-8 italic text-muted-foreground">
                "Stay Hungry, Stay Foolish."
                <footer className="text-sm mt-2 font-semibold text-primary">— Steve Jobs</footer>
              </blockquote>

              <p className="text-lg text-card-foreground leading-relaxed mb-6">
                Let's remain relentless in our pursuit of progress and fearless in our ambition. This is our community, BSVer, and we're grateful you're here!
              </p>

              <div className="mt-8 p-6 bg-background rounded-lg border border-border text-center">
                <h3 className="text-2xl font-bold text-primary mb-4">Welcome Home, BSVer</h3>
                <p className="text-muted-foreground">
                  Together, we're building the future of Bitcoin SV—one project, one contribution, one innovation at a time.
                </p>
              </div>
            </div>

            {/* Additional Message at Bottom */}
            <div className="mt-8 bg-card rounded-lg p-8 border border-border">
              <p className="text-lg text-card-foreground leading-relaxed mb-6">
                Welcome to the cornerstone of Bitcoin SV's vision—this very platform. As a member of this community, I'm honored to share a simple truth: <strong>you are already part of something extraordinary.</strong> Steve Jobs once said, "When you grow up, you tend to get told that the world is the way it is... Life can be much broader once you discover one simple fact: Everything around you that you call life was made up by people that were no smarter than you." These words resonate with Satoshi Nakamoto's vision, who wrote in 2009, "I've developed a new open-source P2P e-cash system called Bitcoin. It's completely decentralized, with no central server or trusted parties, because everything is based on crypto proof instead of trust." Like Jobs, Satoshi showed us that ordinary people can build systems to change the world—and this platform is where we carry that torch for BSV.
              </p>

              <p className="text-lg text-card-foreground leading-relaxed mb-6">
                This platform is more than a crowdfunding hub; it's the heartbeat of our collective mission. Whether you're proposing a transformative idea, contributing BSV to fuel a project, or simply exploring the possibilities, your presence strengthens our community. Every action here—every idea shared, every donation made—drives us closer to realizing the full potential of BSV.
              </p>

              <p className="text-lg text-card-foreground leading-relaxed">
                This isn't about scattered forums or distant groups. <strong>This website is our home.</strong> It's where innovators, builders, and believers in Bitcoin SV unite to create something meaningful. Dive into the projects, share your vision, or support the next breakthrough with BSV. As Steve Jobs urged, "Stay Hungry, Stay Foolish." Let's remain relentless in our pursuit of progress and fearless in our ambition. This is our community, BSVer, and we're grateful you're here!
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}