import Link from 'next/link';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'text';

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-colors duration-200';

const variants: Record<Variant, string> = {
  primary: 'h-11 px-6 rounded-full bg-white text-black text-[15px] hover:bg-zinc-200',
  secondary:
    'h-11 px-6 rounded-full border border-white/35 text-white text-[15px] hover:border-white hover:bg-white/5',
  text: 'text-sm text-white hover:text-zinc-300',
};

interface LinkButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}

export function LinkButton({ href, children, variant = 'primary', className, external }: LinkButtonProps) {
  const classes = cn(base, variants[variant], className);
  if (href.startsWith('mailto:') || href.startsWith('tel:')) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
