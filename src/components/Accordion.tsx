import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';

interface AccordionItemProps {
  id: string;
  title: string;
  summary?: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export function AccordionItem({
  id,
  title,
  summary,
  isOpen,
  onToggle,
  children,
}: AccordionItemProps) {
  const contentId = `${id}-content`;

  return (
    <div id={id} className="border border-[#CBD5E1] bg-white rounded-sm">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={onToggle}
          className={`flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0866B3] ${
            isOpen ? 'bg-[#0866B3] text-white' : 'bg-white text-[#0F2438] hover:bg-[#F4F6F8]'
          }`}
        >
          <div className="min-w-0">
            <span className="block text-base font-semibold">{title}</span>
            {summary && (
              <span
                className={`mt-1 block text-xs ${
                  isOpen ? 'text-white/85' : 'text-[#4B5E71]'
                }`}
              >
                {summary}
              </span>
            )}
          </div>
          <ChevronDown
            className={`mt-1 h-5 w-5 shrink-0 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-white' : 'text-[#4B5E71]'
            }`}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>
      </h3>

      {isOpen && (
        <div
          id={contentId}
          className="border-t border-[#E2E8F0] px-5 py-5 text-sm leading-relaxed text-[#0F2438]"
        >
          {children}
        </div>
      )}
    </div>
  );
}
