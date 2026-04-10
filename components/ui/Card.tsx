import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
}

export function Card({ className, hover = true, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'bg-card border border-border rounded-xl overflow-hidden',
        hover && 'transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
