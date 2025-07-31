import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";
import { Link } from "wouter";

interface EmptyStateProps {
  title: string;
  description: string;
  actionText?: string;
  actionHref?: string;
}

export default function EmptyState({ title, description, actionText, actionHref }: EmptyStateProps) {
  return (
    <div className="text-center py-20">
      <div className="mb-8">
        <Rocket className="w-16 h-16 text-gray-600 mx-auto" />
      </div>
      <h3 className="text-2xl font-semibold text-white mb-4">{title}</h3>
      <p className="text-gray-400 mb-8 max-w-md mx-auto">
        {description}
      </p>
      {actionText && actionHref && (
        <Link href={actionHref}>
          <Button className="glossy-effect text-black font-semibold hover-glow">
            {actionText}
          </Button>
        </Link>
      )}
    </div>
  );
}
