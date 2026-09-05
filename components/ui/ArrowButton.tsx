import Link from 'next/link';

type Props = { href: string; label: string; blue?: boolean; className?: string };

export default function ArrowButton({ href, label, blue, className }: Props) {
  return (
    <Link href={href} className={`button w-inline-block ${blue ? ' blue' : ''} ${className || ''}`}>
      <div className="flex_button_general">
        <div>
          <span className="line-inner" data-text={label}>{label}</span>
        </div>
        <div className={`arrow_button ${blue ? ' white' : ''}`}>
          <div className={`arrow_icon ${blue ? ' blue' : ''}`} />
        </div>
      </div>
    </Link>
  );
}