import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  count: number;
  onClick?: () => void;
}

export default function CategoryCard({ title, description, icon: Icon, count, onClick }: CategoryCardProps) {
  return (
    <div 
      className="bg-black rounded-lg p-8 text-center hover-glow cursor-pointer border border-gray-800"
      onClick={onClick}
    >
      <div className="mb-6">
        <Icon className="w-12 h-12 text-yellow-400 mx-auto" />
      </div>
      <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
      <p className="text-gray-400 mb-6">
        {description}
      </p>
      <div className="text-sm text-gray-500">
        {count} {title.toLowerCase()}
      </div>
    </div>
  );
}
