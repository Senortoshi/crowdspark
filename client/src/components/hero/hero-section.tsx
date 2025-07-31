import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import PlatformStats from "./platform-stats";

export default function HeroSection() {
  return (
    <section className="bg-background matte-texture py-20">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 leading-tight">
          Fund the Future with BSV Innovation
        </h1>
        <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
          A professional crowdfunding platform where innovative BSV projects meet passionate investors. 
          Support groundbreaking ideas, track progress transparently, and be part of the Bitcoin SV ecosystem.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link href="/projects">
            <Button className="btn-primary hover-glow px-8 py-4 text-lg">
              Explore Projects
            </Button>
          </Link>
          <Link href="/create-project">
            <Button variant="outline" className="btn-secondary px-8 py-4 text-lg">
              Start Funding
            </Button>
          </Link>
        </div>
        
        <PlatformStats />
      </div>
    </section>
  );
}
