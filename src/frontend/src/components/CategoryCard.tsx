import { Link } from "@tanstack/react-router";
import type { Category } from "../types";

interface CategoryCardProps {
  category: Category;
  index?: number;
}

export default function CategoryCard({
  category,
  index = 1,
}: CategoryCardProps) {
  return (
    <Link
      to="/category/$categoryId"
      params={{ categoryId: category.id }}
      data-ocid={`category.item.${index}`}
      className="group flex flex-col items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-accent transition-smooth cursor-pointer"
      style={{ transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)" }}
    >
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center text-2xl border border-border bg-muted group-hover:bg-accent/10 group-hover:border-accent transition-smooth"
        style={{ transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)" }}
      >
        {category.icon}
      </div>
      <span className="text-foreground font-body font-medium text-sm text-center leading-tight line-clamp-2 group-hover:text-accent transition-colors">
        {category.name}
      </span>
    </Link>
  );
}
