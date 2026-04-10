import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'outline';
}

export function Badge({ className, variant = 'default', children, ...props }: BadgeProps) {
  const variants = {
    default: 'bg-primary/8 text-primary text-xs font-semibold px-3 py-1.5 rounded-full',
    accent: 'bg-accent/12 text-accent text-xs font-semibold px-4 py-1.5 rounded-full border border-accent/35',
    outline: 'bg-background-alt text-primary text-xs font-semibold px-3 py-1 rounded',
  };

  return (
    <span
      className={cn('inline-block tracking-wide', variants[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
}
