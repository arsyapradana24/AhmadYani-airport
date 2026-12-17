import { Link } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-[#4B5E71]">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  /
                </span>
              )}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="hover:text-[#0866B3] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866B3]"
                >
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? 'font-medium text-[#0F2438]' : ''}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
