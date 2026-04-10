import Link from 'next/link';

export function NoticeBar() {
  return (
    <div className="bg-accent text-primary-deep text-center py-2.5 font-heading text-sm font-bold tracking-wide">
      🚀 Launching New Products — Get 20% Off Your First Project!{' '}
      <Link href="#contact" className="text-primary-deep underline">
        Talk to Us
      </Link>
    </div>
  );
}
