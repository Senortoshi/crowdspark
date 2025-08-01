import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Zap } from "lucide-react";

export function FundingIndicator() {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    // Show live indicator every few seconds
    const interval = setInterval(() => {
      setIsActive(true);
      setTimeout(() => setIsActive(false), 300);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Badge 
      variant="outline" 
      className={`
        transition-all duration-300 text-xs
        ${isActive 
          ? 'bg-green-500/20 border-green-500 text-green-400 shadow-green-500/20 shadow-lg' 
          : 'bg-card border-border text-muted-foreground'
        }
      `}
    >
      <Zap className={`mr-1 h-3 w-3 ${isActive ? 'text-green-400' : 'text-muted-foreground'}`} />
      Live Monitoring
    </Badge>
  );
}