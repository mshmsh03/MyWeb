import Link from 'next/link';
import { asset } from '@/lib/site-data';

// The site's vocabulary: links, buttons, headings, bands of colour, ruled lists
// and framed pictures. The files in app/[lang]/_pages/ arrange these; the words
// come from app/[lang]/_content/.

// ---------- Links and marks ----------

// One anchor for every destination. mailto:, tel:, in-page and off-site links
// have nothing for the client router to do; everything else goes through
// next/link so it picks up the basePath. Nothing is prefetched: a prefetch
// fetches the other page's first-screen pictures and styles too, on a
// visitor's phone data, for a page they may never open. The pages are small
// static files and arrive quickly on the click.
export function Anchor({ href, className, children, ...rest }) {
  if (/^(mailto:|tel:|https?:|#)/.test(href)) {
    return (
      <a
        href={href}
        className={className}
        {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noopener' } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} prefetch={false} className={className} {...rest}>
      {children}
    </Link>
  );
}

// The site's two icons, drawn at one weight. They point the way the script is
// read, so both are mirrored under RTL.
const ICONS = {
  arrow: 'M3 8h10M9 4l4 4-4 4',
  out: 'M6 3h7v7M13 3 4.5 11.5',
};

export function Icon({ name, className = '' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block shrink-0 rtl:-scale-x-100 ${className}`}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

// `fill` is the one filled action in a group; `outline` is the quieter one
// beside it.
const BUTTON_TONES = {
  fill: 'bg-action text-on-action hover:bg-action-lit',
  outline: 'shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-ink/10',
};

export function Button({ href, tone = 'fill', className = '', children, ...rest }) {
  return (
    <Anchor
      href={href}
      className={`inline-flex min-h-13 items-center gap-2 rounded-part px-6 font-bold transition-colors ${BUTTON_TONES[tone]} ${className}`}
      {...rest}
    >
      {children}
    </Anchor>
  );
}

// A link on its own line or inside a sentence.
export function TextLink({ href, className = '', children, ...rest }) {
  return (
    <Anchor
      href={href}
      className={`inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-mark decoration-2 underline-offset-4 hover:decoration-4 ${className}`}
      {...rest}
    >
      {children}
    </Anchor>
  );
}

// A client or product name written in Latin stays in the Latin face, and
// left-to-right, inside an Arabic or Kurdish line.
export function Name({ children }) {
  return /^[ -~]+$/.test(children) ? <span className="ltr-fixed">{children}</span> : children;
}

// ---------- Bands and headings ----------

// A band of the page. `ground` paints it (.on-sun and the rest, globals.css);
// without one it is paper, and a hairline along its top divides it from the
// band above. The padding is the same on every page.
export const BAND = 'py-16 sm:py-24';
export const RULE_TOP = 'shadow-[inset_0_1px_0_var(--color-line)]';

export function Band({ id, ground, rule = !ground, className = '', children }) {
  return (
    <section id={id} className={`${BAND} ${ground ? `ground ${ground}` : ''} ${rule ? RULE_TOP : ''} ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

const DISPLAY = 'display wd-wide m-0 font-black rtl:font-extrabold rtl:tracking-normal';

export function PageTitle({ children }) {
  return (
    <h1 className={`${DISPLAY} text-[clamp(3rem,9.5vw,8rem)] leading-[0.92] tracking-[-0.035em] rtl:text-[clamp(2.6rem,7.5vw,6rem)] rtl:leading-[1.4]`}>
      {children}
    </h1>
  );
}

export const H2 = `${DISPLAY} text-[clamp(2.1rem,5vw,4.25rem)] leading-[0.98] tracking-[-0.03em] outline-none rtl:text-[clamp(1.85rem,4.2vw,3.4rem)] rtl:leading-[1.45]`;
const H2_SMALL = `${DISPLAY} text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.1] tracking-[-0.02em] rtl:leading-[1.5]`;

// `small` is a group's heading inside a page; `focusable` lets a link bring
// focus to the heading along with the page.
export function Heading({ id, small = false, focusable = false, children }) {
  return (
    <h2 id={id} tabIndex={focusable ? -1 : undefined} className={small ? H2_SMALL : H2}>
      {children}
    </h2>
  );
}

export function Lead({ className = '', children }) {
  return <p className={`m-0 max-w-[60ch] text-[1.1rem] text-ink-soft ${className}`}>{children}</p>;
}

// A ruled list: a name on one side, a sentence about it on the other. The two
// sides sit side by side only when the list itself is wide enough; it is a
// container, so the same list stacks in a narrow column. Each row draws the
// rule above itself and the list draws the last one. RULED and RULE_ROW are
// shared with the other ruled lists of the site.
//
// A list that shares its rows with a neighbour through subgrid cannot be a
// container (containment makes it lay out on its own), so it passes
// `contained={false}` and its rows stay stacked.
export const RULED = 'm-0 shadow-[0_1px_0_var(--color-line)]';
export const RULE_ROW = 'content-center border-t border-line py-4';

export function RuledList({ contained = true, className = '', children }) {
  return (
    <dl className={`${contained ? '@container' : ''} ${RULED} ${className}`}>
      {children}
    </dl>
  );
}

export function RuledRow({ term, children }) {
  return (
    <div className={`grid gap-x-10 gap-y-1 ${RULE_ROW} @2xl:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] @2xl:items-baseline`}>
      <dt className="display wd-display text-[1.15rem] leading-snug font-extrabold rtl:leading-[1.6]">{term}</dt>
      <dd className="m-0 max-w-[60ch] text-ink-soft">{children}</dd>
    </div>
  );
}

// ---------- Pictures ----------

// A device's screen: a dark bezel round a screenshot of software.
export function DeviceScreen({ caption, className = '', src, width, height, alt }) {
  return (
    <figure className={`m-0 ${className}`}>
      <div className="rounded-card bg-graphite p-2 shadow-(--shadow-device) sm:p-2.5">
        <img src={asset(src)} width={width} height={height} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full rounded-[6px]" />
      </div>
      {caption ? <figcaption className="mt-3 text-[0.95rem] text-ink-soft">{caption}</figcaption> : null}
    </figure>
  );
}
