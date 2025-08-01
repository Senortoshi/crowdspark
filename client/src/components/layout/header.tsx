import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { WalletConnector } from "@/components/wallet/wallet-connector";

export default function Header() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "Projects", href: "/projects" },
  ];

  const NavItems = ({ onItemClick }: { onItemClick?: () => void }) => (
    <>
      {navigation.map((item) => (
        <Link key={item.name} href={item.href}>
          <a 
            className={`text-foreground hover:text-primary transition-colors duration-200 ${
              location === item.href ? 'text-primary' : ''
            }`}
            onClick={onItemClick}
          >
            {item.name}
          </a>
        </Link>
      ))}
    </>
  );

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center space-x-3">
              <div className="text-primary text-2xl font-bold bitcoin-logo">₿</div>
              <span className="text-xl font-semibold text-primary">BSV Crowdfunding</span>
            </a>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            <NavItems />
            <WalletConnector />
            <Link href="/create-project">
              <Button className="btn-primary hover-glow">
                Start a Project
              </Button>
            </Link>
          </nav>
          
          {/* Mobile menu button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4 mt-6">
                <NavItems onItemClick={() => setIsOpen(false)} />
                <WalletConnector />
                <Link href="/create-project">
                  <Button className="w-full btn-primary" onClick={() => setIsOpen(false)}>
                    Start a Project
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
