import { ReactNode } from 'react';

interface SectionLabelProps {
  children: ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="w-6 h-px bg-[#D6B04A]" />
      <span className="section-label text-[#D6B04A]">{children}</span>
      <div className="w-6 h-px bg-[#D6B04A]" />
    </div>
  );
}
