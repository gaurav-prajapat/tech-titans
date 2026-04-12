import Link from 'next/link';

export function NoticeBar() {
  return (
    <div className="bg-accent text-primary-deep text-center py-2 sm:py-2.5 font-heading text-xs sm:text-sm font-bold tracking-wide px-2">
      🚀 Launching New Products — Get 20% Off Your First Project!{' '}
      <Link href="#contact" className="text-primary-deep underline hover:no-underline">
        Talk to Us
      </Link>
    </div>
  );
}
