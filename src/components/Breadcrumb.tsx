import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-[13px] text-[#7A7168]">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#C3B9AB]" strokeWidth={1.6} />}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className="transition-colors hover:text-[#0F5C59] hover:underline underline-offset-4"
              >
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "font-medium text-[#2C2623]" : ""}>{item.label}</span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
