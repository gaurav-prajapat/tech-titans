import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'sm' | 'pricing-outline' | 'pricing-filled';
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    const baseStyles = 'font-heading font-bold tracking-wide transition-all duration-200 inline-flex items-center justify-center';
    
    const variants = {
      primary: 'bg-accent text-primary-deep px-9 py-4 rounded-lg text-sm hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/35',
      outline: 'border-[1.5px] border-white/40 text-white px-9 py-[15px] rounded-lg text-sm hover:border-white hover:bg-white/8',
      sm: 'bg-primary text-white px-6 py-2.5 rounded-lg text-xs hover:bg-primary-light hover:-translate-y-0.5',
      'pricing-outline': 'border-[1.5px] border-primary text-primary px-4 py-3.5 rounded-lg text-sm hover:bg-primary hover:text-white block text-center',
      'pricing-filled': 'bg-accent text-primary-deep px-4 py-3.5 rounded-lg text-sm hover:bg-accent-hover block text-center',
    };

    return (
      <button
        className={cn(baseStyles, variants[variant], className)}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
