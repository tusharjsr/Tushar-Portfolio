import React from 'react';
import { PracticeProjectItem } from '../data/resumeData';

interface PracticePreviewArtProps {
  project: PracticeProjectItem;
}

export const PracticePreviewArt: React.FC<PracticePreviewArtProps> = ({
  project,
}) => {
  const isDark = project.tone === 'espresso';
  const stageBg = isDark ? 'bg-[#241A14]' : 'bg-[#EAE0D2]';
  const chromeBg = isDark
    ? 'bg-[#1C140F] border-[#F2E9DD]/10 text-[#C4B19C]'
    : 'bg-[#F6F1E9] border-[#2B1E16]/10 text-[#7A6351]';
  const frameBg = isDark
    ? 'bg-[#2D2119] border-[#F2E9DD]/12'
    : 'bg-[#FAF6F0] border-[#2B1E16]/12';

  const renderCanvas = () => {
    switch (project.id) {
      case 'blog':
        return (
          <div className="grid h-full grid-cols-12 gap-2.5 p-3">
            <div className="col-span-7 flex flex-col justify-between rounded-md border border-[#F2E9DD]/10 bg-[#231913] p-2.5">
              <div className="space-y-1.5">
                <span className="inline-block rounded-full bg-[#C89666]/20 px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-wider text-[#DFBC94]">
                  Featured Post
                </span>
                <p className="font-serif italic text-[11px] leading-tight text-[#F2E9DD]">
                  Editorial Stories &amp; Dev Notes
                </p>
                <div className="space-y-1 pt-0.5">
                  <div className="h-1 w-11/12 rounded-full bg-[#F2E9DD]/22" />
                  <div className="h-1 w-8/12 rounded-full bg-[#F2E9DD]/14" />
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C89666]" />
                  <span className="h-1 w-8 rounded-full bg-[#F2E9DD]/30" />
                </div>
                <span className="font-mono text-[6px] text-[#C89666]">READ →</span>
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-2">
              <div className="flex-1 rounded-md bg-gradient-to-br from-[#C89666]/55 to-[#6E4527]/70 p-2">
                <div className="h-full w-full rounded border border-[#F2E9DD]/20" />
              </div>
              <div className="space-y-1 rounded-md border border-[#F2E9DD]/10 bg-[#231913] p-2">
                <div className="h-1 w-full rounded-full bg-[#F2E9DD]/28" />
                <div className="h-1 w-2/3 rounded-full bg-[#C89666]/60" />
              </div>
            </div>
          </div>
        );

      case 'clothing':
        return (
          <div className="grid h-full grid-cols-12 gap-2.5 p-3">
            <div className="col-span-5 flex flex-col justify-between py-1">
              <span className="font-mono text-[6px] uppercase tracking-[0.2em] text-[#9A633A]">
                Sustain Style
              </span>
              <div>
                <p className="font-serif italic text-[13px] leading-[1.05] text-[#2B1E16]">
                  Autumn Linen Edit
                </p>
                <p className="mt-1 font-mono text-[6px] uppercase tracking-widest text-[#846D5B]">
                  Collection &apos;25
                </p>
              </div>
              <span className="inline-flex w-fit items-center rounded-full bg-[#2B1E16] px-2 py-0.5 font-mono text-[6px] uppercase text-[#FAF6F0]">
                Shop Look
              </span>
            </div>
            <div className="col-span-4 overflow-hidden rounded-t-full border border-[#2B1E16]/12 bg-gradient-to-b from-[#D7C3AA] via-[#B89572] to-[#8C613D] p-1.5">
              <div className="h-full w-full rounded-t-full border border-[#FAF6F0]/45" />
            </div>
            <div className="col-span-3 flex flex-col gap-1.5">
              <div className="flex-1 rounded bg-[#E6DAC9]" />
              <div className="flex-1 rounded bg-[#C89666]/45" />
              <div className="h-3 rounded bg-[#2B1E16]/12" />
            </div>
          </div>
        );

      case 'finance':
        return (
          <div className="flex h-full flex-col justify-between gap-2 p-3">
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { k: 'Balance', v: '$42.8k' },
                { k: 'Savings', v: '+18.4%' },
                { k: 'Monthly', v: '$6.2k' },
              ].map((m, i) => (
                <div
                  key={m.k}
                  className="rounded border border-[#F2E9DD]/10 bg-[#231913] px-2 py-1.5"
                >
                  <span className="block font-mono text-[5.5px] uppercase text-[#A89480]">
                    {m.k}
                  </span>
                  <span
                    className={`font-display text-[9px] font-bold tabular-nums ${
                      i === 1 ? 'text-[#DFBC94]' : 'text-[#F2E9DD]'
                    }`}
                  >
                    {m.v}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-1 items-end justify-between gap-1.5 rounded border border-[#F2E9DD]/10 bg-[#231913] px-2.5 pb-2 pt-3">
              {[38, 62, 48, 78, 56, 92, 74, 86, 68].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    backgroundColor:
                      i === 5 || i === 7
                        ? '#C89666'
                        : 'rgba(242, 233, 221, 0.22)',
                  }}
                />
              ))}
            </div>
          </div>
        );

      case 'kanban':
        return (
          <div className="grid h-full grid-cols-3 gap-2 p-3">
            {[
              { name: 'To Do', count: '3', items: [true, false, false] },
              { name: 'Progress', count: '2', items: [true, true] },
              { name: 'Done', count: '3', items: [false, true, false] },
            ].map((col, cIdx) => (
              <div
                key={col.name}
                className="flex flex-col gap-1.5 rounded-md border border-[#2B1E16]/10 bg-[#EFE7DB] p-1.5"
              >
                <div className="flex items-center justify-between px-0.5">
                  <span className="font-mono text-[6px] font-medium uppercase text-[#5C4738]">
                    {col.name}
                  </span>
                  <span className="font-mono text-[5.5px] text-[#9A633A]">
                    {col.count}
                  </span>
                </div>
                {col.items.map((accent, i) => (
                  <div
                    key={i}
                    className="space-y-1 rounded border border-[#2B1E16]/10 bg-[#FAF6F0] p-1.5 shadow-[0_1px_2px_rgba(43,30,22,0.06)]"
                  >
                    <div
                      className="h-1 w-5 rounded-full"
                      style={{
                        backgroundColor:
                          accent && cIdx === 1
                            ? '#9A633A'
                            : accent
                              ? '#C69C6D'
                              : 'rgba(43,30,22,0.18)',
                      }}
                    />
                    <div className="h-1 w-full rounded-full bg-[#2B1E16]/14" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        );

      case 'travel':
        return (
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-sm bg-gradient-to-b from-[#3A2A1F] via-[#2B1E16] to-[#1D140F] p-3">
            <svg
              viewBox="0 0 240 90"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 w-full opacity-55"
            >
              <circle cx="176" cy="24" r="14" fill="#C89666" opacity="0.55" />
              <path
                d="M0 78 L52 38 L94 64 L144 28 L194 62 L240 42 L240 90 L0 90 Z"
                fill="#8E5F3A"
                opacity="0.45"
              />
              <path
                d="M0 90 L70 54 L126 76 L186 48 L240 72 L240 90 Z"
                fill="#1D140F"
              />
            </svg>
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[6px] uppercase tracking-[0.2em] text-[#DFBC94]">
                Wanderlust
              </span>
              <span className="rounded-full border border-[#F2E9DD]/20 px-1.5 py-0.5 font-mono text-[5.5px] text-[#F2E9DD]">
                120+ Stays
              </span>
            </div>
            <div className="relative z-10">
              <p className="font-serif italic text-[13px] text-[#F2E9DD]">
                Curated Journeys
              </p>
              <div className="mt-1.5 flex items-center justify-between rounded-full border border-[#F2E9DD]/18 bg-[#241A14]/85 px-2.5 py-1 backdrop-blur-sm">
                <span className="font-mono text-[5.5px] text-[#CABAA7]">
                  Where to next?
                </span>
                <span className="rounded-full bg-[#C89666] px-1.5 py-0.5 font-mono text-[5.5px] font-semibold text-[#1A1410]">
                  Explore
                </span>
              </div>
            </div>
          </div>
        );

      case 'shopsy':
        return (
          <div className="flex h-full flex-col justify-between gap-2 p-3">
            <div className="flex items-center justify-between rounded-md bg-[#2B1E16] px-2.5 py-1.5 text-[#FAF6F0]">
              <div>
                <p className="font-mono text-[5.5px] uppercase tracking-widest text-[#DFBC94]">
                  Season Sale
                </p>
                <p className="font-display text-[9px] font-bold">Up to 40% Off</p>
              </div>
              <span className="rounded-full bg-[#C69C6D] px-2 py-0.5 font-mono text-[5.5px] font-semibold text-[#2B1E16]">
                Cart (2)
              </span>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-2">
              {['#D9C5AE', '#C4A07B', '#E5D8C6'].map((tone, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-between rounded border border-[#2B1E16]/10 bg-[#FAF6F0] p-1"
                >
                  <div
                    className="flex-1 rounded-sm"
                    style={{ backgroundColor: tone }}
                  />
                  <div className="mt-1 flex items-center justify-between px-0.5">
                    <span className="h-1 w-6 rounded-full bg-[#2B1E16]/25" />
                    <span className="font-mono text-[5.5px] font-semibold text-[#9A633A]">
                      ${29 + i * 15}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'books':
        return (
          <div className="grid h-full grid-cols-12 items-end gap-2.5 p-3">
            <div className="col-span-5 flex h-full flex-col justify-between rounded-md border border-[#2B1E16]/12 bg-[#2B1E16] p-2.5 text-[#FAF6F0]">
              <span className="font-mono text-[5.5px] uppercase tracking-widest text-[#DFBC94]">
                Bestseller
              </span>
              <p className="font-serif italic text-[11px] leading-tight">
                The Design Library
              </p>
              <div className="h-[1px] w-full bg-[#DFBC94]/40" />
            </div>
            <div className="col-span-7 flex h-full flex-col justify-end">
              <div className="flex h-4/5 items-end gap-1.5 border-b-2 border-[#9A633A]/55 pb-1">
                {[
                  { h: '76%', bg: '#9A633A' },
                  { h: '92%', bg: '#2B1E16' },
                  { h: '68%', bg: '#C69C6D' },
                  { h: '88%', bg: '#5C4738' },
                  { h: '74%', bg: '#B08259' },
                  { h: '82%', bg: '#3E2C21' },
                ].map((spine, i) => (
                  <div
                    key={i}
                    className="flex flex-1 flex-col items-center justify-between rounded-t-[2px] py-1.5"
                    style={{ height: spine.h, backgroundColor: spine.bg }}
                  >
                    <span className="h-[1px] w-2/3 bg-[#FAF6F0]/45" />
                    <span className="h-[1px] w-2/3 bg-[#FAF6F0]/45" />
                  </div>
                ))}
              </div>
              <div className="mt-1.5 flex items-center justify-between font-mono text-[5.5px] uppercase text-[#846D5B]">
                <span>Curated Catalog</span>
                <span className="text-[#9A633A]">Browse →</span>
              </div>
            </div>
          </div>
        );

      case 'foodie':
        return (
          <div className="grid h-full grid-cols-12 items-center gap-2.5 p-3">
            <div className="col-span-5 flex items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#C89666]/55 bg-[#231913] p-2">
                <div className="flex h-full w-full items-center justify-center rounded-full border border-dashed border-[#DFBC94]/50 bg-gradient-to-br from-[#C89666]/50 to-[#7A4A28]/75">
                  <span className="h-3 w-3 rounded-full bg-[#F2E9DD]/75" />
                </div>
              </div>
            </div>
            <div className="col-span-7 flex flex-col gap-1.5">
              <span className="font-mono text-[6px] uppercase tracking-[0.2em] text-[#DFBC94]">
                Foodie Zone
              </span>
              {[
                { name: 'Artisan Bowl', price: '₹280' },
                { name: 'Truffle Pasta', price: '₹360' },
                { name: 'Warm Espresso', price: '₹160' },
              ].map((dish) => (
                <div
                  key={dish.name}
                  className="flex items-center justify-between border-b border-[#F2E9DD]/12 pb-1 text-[7.5px]"
                >
                  <span className="text-[#F2E9DD]/90">{dish.name}</span>
                  <span className="font-mono text-[6.5px] text-[#C89666]">
                    {dish.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'cars':
        return (
          <div className="flex h-full flex-col justify-between p-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-[5.5px] uppercase tracking-[0.18em] text-[#9A633A]">
                  Reserve Fleet
                </span>
                <p className="font-display text-[10px] font-bold text-[#2B1E16]">
                  Grand Tourer GT
                </p>
              </div>
              <span className="rounded-full border border-[#9A633A]/40 bg-[#9A633A]/10 px-2 py-0.5 font-mono text-[6px] font-semibold text-[#9A633A]">
                $89 / day
              </span>
            </div>
            {/* Minimal architectural coupe silhouette */}
            <svg
              viewBox="0 0 220 56"
              aria-hidden="true"
              className="mx-auto w-full max-w-[190px]"
            >
              <path
                d="M16 38 L28 24 L68 18 L116 10 L166 14 L196 26 L206 34 L204 40 L18 40 Z"
                fill="#2B1E16"
                fillOpacity="0.1"
                stroke="#2B1E16"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M72 20 L114 14 L154 17 L166 24 L68 24 Z"
                fill="#9A633A"
                fillOpacity="0.32"
              />
              <circle cx="56" cy="40" r="9.5" fill="#FAF6F0" stroke="#2B1E16" strokeWidth="2.4" />
              <circle cx="56" cy="40" r="3.5" fill="#9A633A" />
              <circle cx="166" cy="40" r="9.5" fill="#FAF6F0" stroke="#2B1E16" strokeWidth="2.4" />
              <circle cx="166" cy="40" r="3.5" fill="#9A633A" />
            </svg>
            <div className="flex items-center justify-between font-mono text-[5.5px] uppercase text-[#846D5B]">
              <span>Auto · Petrol</span>
              <span>Instant Book →</span>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="flex h-full items-center justify-center p-3">
            <div className="flex w-44 flex-col items-center rounded-xl border border-[#F2E9DD]/14 bg-[#231913] px-4 py-2.5 text-center shadow-lg">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C89666] bg-[#C89666]/20 font-display text-[11px] font-extrabold text-[#F2E9DD]">
                T.
              </div>
              <p className="mt-1.5 font-display text-[9px] font-bold text-[#F2E9DD]">
                Tushar
              </p>
              <p className="font-mono text-[5.5px] uppercase tracking-wider text-[#DFBC94]">
                Frontend Developer
              </p>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full border border-[#F2E9DD]/25" />
                <span className="h-2.5 w-2.5 rounded-full border border-[#C89666]" />
                <span className="h-2.5 w-2.5 rounded-full border border-[#F2E9DD]/25" />
              </div>
            </div>
          </div>
        );

      case 'router':
        return (
          <div className="flex h-full flex-col justify-between p-3">
            <div className="flex items-center gap-1.5">
              {['/home', '/about', '/github', '/contact'].map((route, i) => (
                <span
                  key={route}
                  className="rounded-full border px-2 py-0.5 font-mono text-[5.5px]"
                  style={{
                    borderColor:
                      i === 1 ? '#9A633A' : 'rgba(43,30,22,0.16)',
                    backgroundColor:
                      i === 1 ? '#9A633A' : 'transparent',
                    color: i === 1 ? '#FAF6F0' : '#5C4738',
                  }}
                >
                  {route}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-center gap-2 py-1">
              {['App', 'Outlet', 'View'].map((node, i) => (
                <React.Fragment key={node}>
                  <div
                    className={`rounded-md border px-3 py-2 font-mono text-[6.5px] font-medium ${
                      i === 1
                        ? 'border-[#9A633A] bg-[#9A633A]/12 text-[#9A633A]'
                        : 'border-[#2B1E16]/16 bg-[#EFE7DB] text-[#2B1E16]'
                    }`}
                  >
                    &lt;{node} /&gt;
                  </div>
                  {i < 2 && (
                    <span className="font-mono text-[8px] text-[#9A633A]">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <div className="flex justify-between font-mono text-[5.5px] uppercase text-[#846D5B]">
              <span>SPA Client Routing</span>
              <span>Zero Reload</span>
            </div>
          </div>
        );

      case 'calculator':
        return (
          <div className="flex h-full items-center justify-center p-2.5">
            <div className="w-36 rounded-xl border border-[#F2E9DD]/14 bg-[#1E1510] p-2">
              <div className="mb-1.5 rounded bg-[#2B1F17] px-2 py-1 text-right font-mono text-[10px] font-medium tabular-nums text-[#F2E9DD]">
                1,248.50
              </div>
              <div className="grid grid-cols-4 gap-1 font-mono text-[6px]">
                {[
                  'C',
                  '±',
                  '%',
                  '÷',
                  '7',
                  '8',
                  '9',
                  '×',
                  '4',
                  '5',
                  '6',
                  '−',
                  '1',
                  '2',
                  '3',
                  '=',
                ].map((key) => {
                  const isOp = ['÷', '×', '−', '='].includes(key);
                  return (
                    <span
                      key={key}
                      className={`flex h-3.5 items-center justify-center rounded-[3px] ${
                        key === '='
                          ? 'bg-[#C89666] font-bold text-[#1A1410]'
                          : isOp
                            ? 'bg-[#C89666]/25 text-[#DFBC94]'
                            : 'bg-[#F2E9DD]/10 text-[#F2E9DD]/80'
                      }`}
                    >
                      {key}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden p-3.5 sm:p-4 transition-colors duration-300 ${stageBg}`}
    >
      {/* Subtle diagonal sheen texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 85% 15%, rgba(200,150,102,0.18), transparent 55%)'
            : 'radial-gradient(circle at 85% 15%, rgba(154,99,58,0.14), transparent 55%)',
        }}
      />

      {/* Inner Mini Browser Frame */}
      <div
        className={`relative z-10 flex h-full w-full flex-col overflow-hidden rounded-xl border shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.02] ${frameBg}`}
      >
        {/* Minimal Browser Bar */}
        <div
          className={`flex items-center justify-between border-b px-2.5 py-1.5 ${chromeBg}`}
        >
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C89666]/80" />
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-30" />
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-20" />
          </div>
          <span className="max-w-[140px] truncate font-mono text-[7px] tracking-tight opacity-80">
            {project.domainSlug}
          </span>
          <span className="font-mono text-[6px] uppercase opacity-50">
            {project.index}
          </span>
        </div>

        {/* Project-Specific Architectural UI Preview */}
        <div className="flex-1 overflow-hidden">{renderCanvas()}</div>
      </div>
    </div>
  );
};
