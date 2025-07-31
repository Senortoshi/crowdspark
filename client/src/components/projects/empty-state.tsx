import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  actionText: string;
  actionHref: string;
}

export default function EmptyState({ title, description, actionText, actionHref }: EmptyStateProps) {
  return (
    <div className="text-center py-20">
      <div className="mb-8">
        <Rocket className="h-16 w-16 mx-auto text-muted-foreground" />
      </div>
      <h3 className="text-2xl font-semibold text-primary mb-4">{title}</h3>
      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        {description}
      </p>
      <Link href={actionHref}>
        <Button className="btn-primary hover-glow">
          {actionText}
        </Button>
      </Link>
    </div>
  );
}
