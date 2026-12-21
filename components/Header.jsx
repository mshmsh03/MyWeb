'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BASE_PATH, LANGS, NAME, PAGES, SITE, pagePath, routeFromPathname } from '@/lib/site-data';
import CommandButton from './command/CommandButton';

// The header lives in the layout, not in each page, so client-side navigation
// leaves it mounted. It reads the route from the URL (routeFromPathname)
// rather than taking it as a prop.
//
// It has no ground of its own: the page's first section runs up behind it
// (globals.css), so it takes the colour of whatever device is on show. It
// scrolls away with the page; search, the languages and Effects are in the
// command menu, a key press away from anywhere.

// The current page and the current language carry the same underline.
const HERE = 'underline decoration-[3px] underline-offset-[7px]';
const LINK = 'inline-flex h-11 items-center text-[0.98rem] font-semibold decoration-2 underline-offset-[7px]';

export default function Header({ lang, menu }) {
  const t = SITE[lang];
  const { section, path } = routeFromPathname(usePathname());

  return (
    <header className="relative z-20 pt-1 md:flex md:h-(--header-h) md:items-center md:pt-0">
      <div className="wrap flex flex-wrap items-center gap-x-5 md:flex-nowrap lg:gap-x-8">
        {/* The home link: the name, as it is written on everything he signs. */}
        <div className="me-auto">
          <Link
            href={pagePath(lang, 'index')}
            prefetch={false}
            aria-current={path === 'index' ? 'page' : undefined}
            className="ltr-fixed wd-display !inline-flex min-h-12 items-center text-[1.05rem] leading-tight font-extrabold tracking-[-0.01em] whitespace-nowrap"
          >
            {NAME}
          </Link>
        </div>

        <div className="md:order-last md:-ms-3">
          <CommandButton lang={lang} words={menu} />
        </div>

        {/* On a phone the pages and the languages share a second row. Nothing
            is prefetched: the pages are small, and prefetching them would
            fetch every other page's pictures and styles on every visit. */}
        <div className="flex w-full flex-wrap items-center justify-between gap-x-4 md:w-auto md:flex-nowrap md:gap-x-5 lg:gap-x-8">
          <nav className="flex items-center gap-x-4 md:gap-x-5 lg:gap-x-8">
            {PAGES.filter((p) => p !== 'index').map((p) => (
              <Link
                key={p}
                href={pagePath(lang, p)}
                prefetch={false}
                aria-current={p === section ? 'page' : undefined}
                className={`${LINK} ${p === section ? HERE : 'hover:underline'}`}
              >
                {t.nav[p]}
              </Link>
            ))}
          </nav>

          {/* Each language is written in itself and links to the same page in
              that language, which is what makes all three indexable. They are
              plain links, so the switch is a full page load: the page turns
              over like a mirror into the new direction (the view transition
              in globals.css). The two names are set in a system face on the
              English pages: drawn in the site's Arabic face they would load
              that font there for two words. On a phone only the other two are
              listed, so the pages and the languages fit on one row. */}
          <div role="group" aria-label={t.langSwitchLabel} className="flex items-center gap-x-2 md:gap-x-4" dir="ltr">
            {LANGS.map((l) => (
              <a
                key={l}
                href={`${BASE_PATH}${pagePath(l, path)}`}
                hrefLang={SITE[l].hreflang}
                lang={SITE[l].hreflang}
                aria-current={l === lang ? 'true' : undefined}
                className={`${LINK} min-w-11 justify-center md:min-w-6 ${l === 'en' ? 'font-sans' : 'ltr:font-[Segoe_UI,Tahoma,sans-serif]'} ${
                  l === lang ? `${HERE} max-md:hidden` : 'hover:underline'
                }`}
              >
                {l === 'en' ? <abbr title={SITE.en.selfName} className="no-underline">EN</abbr> : SITE[l].selfName}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
