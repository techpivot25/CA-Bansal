import { FIRM_CONFIG } from '../data/firmData';

interface FirmLogoProps {
  variant?: 'compact' | 'full';
  theme?: 'light' | 'dark';
}

/**
 * Vector monogram reproducing the interlocking BB navy-and-gold mark
 * for crisp rendering at both top-bar and full brand lockup sizes.
 */
export function FirmMonogram({
  className = 'w-8 h-8',
  theme = 'light',
}: {
  className?: string;
  theme?: 'light' | 'dark';
}) {
  const primaryFill = theme === 'dark' ? '#FFFFFF' : '#0F2B4C';
  const goldFill = theme === 'dark' ? '#E6B865' : '#C8963E';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Offset Interlocking Gold B */}
      <path
        d="M33 17.5h8.2c5.2 0 8.8 2.8 8.8 7.2 0 3.1-1.8 5.3-4.6 6.3 3.6.9 5.7 3.6 5.7 7.2 0 5-4.1 8.3-10 8.3H33v-4.4h7.4c3.3 0 5.3-1.6 5.3-4.2 0-2.7-2-4.3-5.4-4.3H33v-4.2h6.9c2.9 0 4.8-1.4 4.8-3.6 0-2.3-1.8-3.5-4.8-3.5H33v-4.8Z"
        fill={goldFill}
      />
      {/* Primary Serif Interlocking B */}
      <path
        d="M12 11h18.5c6.7 0 11.2 3.5 11.2 8.8 0 3.8-2.2 6.6-5.7 8 4.4 1.2 7 4.4 7 9 0 6.2-5.1 10.2-12.5 10.2H12v-4.2h4.2V15.2H12V11Zm9.8 4.2v11.6h7.8c3.8 0 6.1-1.9 6.1-5.8s-2.3-5.8-6.1-5.8h-7.8Zm0 15.8v12.8h8.6c4.2 0 6.7-2.2 6.7-6.4 0-4.2-2.5-6.4-6.7-6.4h-8.6Z"
        fill={primaryFill}
      />
      {/* Left Crossbar Stem Accent matching BB monogram */}
      <rect x="13" y="27.2" width="11" height="3.8" fill={primaryFill} />
    </svg>
  );
}

export function FirmLogo({ variant = 'compact', theme = 'light' }: FirmLogoProps) {
  if (variant === 'full') {
    return (
      <div className="inline-flex flex-col items-start">
        <div className="flex items-center gap-3">
          <FirmMonogram className="w-10 h-10 shrink-0" theme={theme} />
          <div>
            <p
              className={`font-display text-lg font-bold tracking-tight leading-none ${
                theme === 'dark' ? 'text-white' : 'text-[#0F2B4C]'
              }`}
            >
              {FIRM_CONFIG.firmName}
            </p>
            <p
              className={`text-[11px] font-semibold tracking-[0.14em] uppercase mt-1 ${
                theme === 'dark' ? 'text-[#E6B865]' : 'text-[#C8963E]'
              }`}
            >
              {FIRM_CONFIG.subtitle}
            </p>
          </div>
        </div>
        <p
          className={`text-[10px] tracking-[0.12em] uppercase mt-2.5 pt-2 border-t ${
            theme === 'dark'
              ? 'text-slate-300 border-slate-700/70'
              : 'text-slate-500 border-slate-200'
          }`}
        >
          {FIRM_CONFIG.hubsList.join(' • ')}
        </p>
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <FirmMonogram className="w-7 h-7 shrink-0" theme={theme} />
      <span
        className={`font-display text-base sm:text-lg font-bold tracking-tight ${
          theme === 'dark' ? 'text-white' : 'text-[#0F2B4C]'
        }`}
      >
        {FIRM_CONFIG.firmName}
      </span>
    </span>
  );
}
