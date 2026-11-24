import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { NavTab } from '../types';

export interface BreadcrumbItem {
  label: string;
  tab?: NavTab;
  subSlug?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (tab: NavTab, subSlug?: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => {
  // Generate JSON-LD BreadcrumbList
  const breadcrumbListSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://estatemotion.com/',
      },
      ...items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: item.label,
        item: item.tab ? `https://estatemotion.com/${item.tab}${item.subSlug ? `/${item.subSlug}` : ''}` : undefined,
      })),
    ],
  };

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbListSchema) }}
      />
      <ol className="flex items-center flex-wrap gap-1.5 text-xs text-gray-400">
        <li>
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            <Home className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#D4AF37]" />
            <span>Home</span>
          </button>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center gap-1.5">
              <ChevronRight className="w-3 h-3 text-gray-600 shrink-0" />
              {isLast || !item.tab ? (
                <span className="text-gray-200 font-medium truncate max-w-[200px] sm:max-w-none" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <button
                  onClick={() => onNavigate(item.tab!, item.subSlug)}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
