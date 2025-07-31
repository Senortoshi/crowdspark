import { Link } from "wouter";

export default function Footer() {
  const footerSections = [
    {
      title: "Platform",
      links: [
        { name: "How it Works", href: "#how-it-works" },
        { name: "Fees", href: "#fees" },
        { name: "Security", href: "#security" },
      ],
    },
    {
      title: "Community",
      links: [
        { name: "Guidelines", href: "#guidelines" },
        { name: "Support", href: "#support" },
        { name: "Blog", href: "#blog" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Terms of Service", href: "#terms" },
        { name: "Privacy Policy", href: "#privacy" },
        { name: "Cookie Policy", href: "#cookies" },
      ],
    },
  ];

  return (
    <footer className="bg-card py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="text-primary text-2xl font-bold bitcoin-logo">₿</div>
              <span className="text-xl font-semibold text-primary">BSV Crowdfunding</span>
            </div>
            <p className="text-muted-foreground">
              Empowering BSV innovation through community-driven crowdfunding.
            </p>
          </div>
          
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-primary font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href}>
                      <a className="text-muted-foreground hover:text-primary transition-colors">
                        {link.name}
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground">
            © 2024 BSV Crowdfunding Platform. Built with ❤️ for the BSV community.
          </p>
        </div>
      </div>
    </footer>
  );
}
