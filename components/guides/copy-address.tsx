import { useState } from 'react';

type Props = {
  address: string;
  /** Text and icon colour, so it matches the city's page. */
  color: string;
  className?: string;
};

/** The address in plain view, selectable, with a one-click copy button. */
export default function CopyAddress({ address, color, className = '' }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      // Older browsers or no permission: fall back to selecting the text.
      const range = document.createRange();
      const node = document.getElementById(`addr-${address}`);
      if (!node) return;
      range.selectNodeContents(node);
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(range);
      document.execCommand('copy');
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={`flex items-start gap-2 ${className}`}>
      <span aria-hidden="true" className="mt-px select-none text-sm" style={{ color }}>
        📍
      </span>
      <span
        id={`addr-${address}`}
        className="flex-1 select-all text-[0.8rem] leading-snug text-neutral-800"
      >
        {address}
      </span>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy address: ${address}`}
        className="shrink-0 rounded-md border px-2 py-0.5 text-[0.7rem] font-semibold transition-colors"
        style={{
          color: copied ? 'white' : color,
          background: copied ? color : 'white',
          borderColor: color,
        }}
      >
        {copied ? 'Copied ✓' : 'Copy'}
      </button>
    </div>
  );
}
