export default function Footer() {
  return (
    <footer className="bg-card py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="text-primary text-2xl font-bold bitcoin-logo">₿</div>
            <span className="text-xl font-semibold text-primary">BSV Crowdfunding</span>
          </div>
          <p className="text-muted-foreground">
            Empowering BSV innovation through community-driven crowdfunding.
          </p>
        </div>
      </div>
    </footer>
  );
}
