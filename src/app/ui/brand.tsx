import { Globe } from './Globe';
import { useId } from 'react';

/** The Veto mark: a padlock shaped shield guarding a pound sign. */
export function VetoMark({ size = 32, glow = false }: { size?: number; glow?: boolean }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" style={glow ? { filter: 'drop-shadow(0 0 14px color-mix(in srgb, var(--accent) 55%, transparent))' } : undefined}>
      <defs>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--accent-2)" /><stop offset="1" stopColor="var(--accent)" /></linearGradient>
        <linearGradient id={`h${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".35" /><stop offset=".55" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      {/* shackle */}
      <path d="M22 22v-6a10 10 0 0 1 20 0v6" fill="none" stroke={`url(#s${id})`} strokeWidth="5" strokeLinecap="round" />
      {/* shield body */}
      <path d="M32 19 52 25v10c0 12.5-8.4 20.6-20 25-11.6-4.4-20-12.5-20-25V25z" fill={`url(#s${id})`} />
      <path d="M32 19 52 25v10c0 12.5-8.4 20.6-20 25-11.6-4.4-20-12.5-20-25V25z" fill={`url(#h${id})`} />
      {/* pound sign */}
      <path d="M37.5 31.2a5.4 5.4 0 0 0-10.3 2.2c0 2.6 1.2 4.2 1.2 6.9 0 2.3-1 4.1-2.9 5.4h12.4M25.6 39.4h8.8" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Stencil cut wordmark: V with a tick, E without a spine, T with a cut stem, O as a keyhole ring. */
export function VetoWordmark({ height = 18 }: { height?: number }) {
  const id = useId().replace(/:/g, '');
  const w = (height * 124) / 28;
  return (
    <svg width={w} height={height} viewBox="0 0 124 28" role="img" aria-label="Veto">
      <defs><linearGradient id={`w${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="var(--text)" /><stop offset=".62" stopColor="var(--text)" /><stop offset="1" stopColor="var(--accent-2)" /></linearGradient></defs>
      <g fill={`url(#w${id})`}>
        {/* V: left arm, then a heavier right arm that overshoots like a tick */}
        <path d="M0 2h6.4l6.1 16.2L18.6 2H25l-9.2 24H9.2z" />
        <path d="M21.6 2h5.6l-1.6 4.2h-5.6z" opacity=".55" />
        {/* E: three floating bars, the middle one shorter */}
        <rect x="33" y="2" width="18" height="5.2" rx="1" />
        <rect x="33" y="11.4" width="13" height="5.2" rx="1" />
        <rect x="33" y="20.8" width="18" height="5.2" rx="1" />
        {/* T: top bar with a stencil gap above the stem */}
        <rect x="57" y="2" width="22" height="5.2" rx="1" />
        <rect x="65.3" y="9" width="5.4" height="17" rx="1" />
        {/* O: ring with a keyhole */}
        <path fillRule="evenodd" d="M98 1a13 13 0 1 1 0 26 13 13 0 0 1 0-26zm0 5.2a7.8 7.8 0 1 0 0 15.6 7.8 7.8 0 0 0 0-15.6z" />
        <circle cx="98" cy="12.4" r="2.3" />
        <path d="M96.9 13.6h2.2l.7 4.6h-3.6z" />
      </g>
    </svg>
  );
}

export function Brand({ sub = true, size = 30 }: { sub?: boolean; size?: number }) {
  return (
    <div className="flex items-center gap-2.5">
      <VetoMark size={size} />
      <div className="leading-none">
        <VetoWordmark height={size * 0.5} />
        {sub && <div className="t3 mt-1.5 whitespace-nowrap text-[9px] font-medium tracking-[.16em]">FINANCIAL CRIME TRIAGE</div>}
      </div>
    </div>
  );
}

/** The globe turns in the middle of every page, behind the content, never clickable. */
export function Ambient() {
  return (
    <div className="ambient pointer-events-none fixed bottom-0 left-0 right-0 top-[29px] z-0 lg:left-[248px]" aria-hidden="true">
      <Globe className="ambient-globe" />
    </div>
  );
}
