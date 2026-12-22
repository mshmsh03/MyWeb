import { BASE_PATH, asset, pagePath } from '@/lib/site-data';
import { JOBS, job, siteUrl } from '@/lib/jobs';
import PageMorph from './PageMorph';
import { Icon, Name, TextLink } from './sections';

// The work with a real picture of it, as large coloured cards. A job only gets
// a card when its picture is in the repository; the others are lines of text
// on the Projects page.
//
// A website's card holds its home page; the software's runs the full width,
// with its words beside its screen. `morph` is for the Projects page: there a
// job with a page of its own carries its screen across to it, and back
// (PageMorph). `first` marks the picture that is the largest thing on the
// first screen, so it is fetched at once.
const PICTURED = JOBS.filter((j) => j.shot);

const CARD_TITLE = 'display m-0 leading-[1.1] font-extrabold tracking-[-0.02em] wd-display rtl:leading-[1.45] rtl:tracking-normal';

// The width each picture is drawn at, for the browser to choose a file by.
const SIZES = {
  website: '(min-width: 1024px) 760px, 90vw',
  software: '(min-width: 1024px) 860px, 90vw',
};

function Picture({ j, lang, alt, first, sizes = SIZES[j.kind], className }) {
  const [width, height] = j.shot.size;
  const src = `/assets/work/${j.shot[lang]}`;
  return (
    <img
      src={asset(src)}
      srcSet={[...j.shot.copies[lang].map(([file, w]) => `${asset(`/assets/work/${file}`)} ${w}w`), `${asset(src)} ${width}w`].join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={first ? 'eager' : 'lazy'}
      fetchPriority={first ? 'high' : undefined}
      decoding="async"
      className={className}
    />
  );
}

export default function WorkCards({ lang, t, level = 3, morph = false, first = false }) {
  const H = `h${level}`;
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-6">
      {PICTURED.map((j, i) => {
        const c = t.jobs[j.id];
        const wide = j.kind === 'software';
        const className = `ground ${j.ground} flex flex-col overflow-hidden rounded-card px-5 pt-7 sm:px-9 sm:pt-9 ${
          wide ? 'lg:col-span-2 lg:flex-row lg:items-start lg:gap-12' : ''
        }`;
        const card = (
          <>
            <div className={wide ? 'shrink-0 lg:w-[350px] lg:pb-9' : ''}>
              <H className={`${CARD_TITLE} text-[clamp(1.6rem,2.5vw,2.15rem)]`}>
                <Name>{c.name}</Name>
              </H>
              <p className="m-0 mt-2 max-w-[48ch]">{c.done}</p>
              {j.page ? (
                <TextLink href={pagePath(lang, j.page)} className="mt-2">
                  {t.more}
                  <Icon name="arrow" />
                </TextLink>
              ) : (
                <TextLink href={siteUrl(j, lang)} className="mt-2">
                  <span className="ltr-fixed">{j.site}</span>
                  <Icon name="out" />
                </TextLink>
              )}
            </div>
            {/* The picture runs off the foot of its card, like a window
                taller than the space it is in. Side by side, a website's is
                also cut at the end, just past its headline: the height
                follows the window so that stays true as the card narrows. */}
            <div
              data-frame={morph && j.page ? true : undefined}
              className={`mt-6 overflow-hidden rounded-t-part shadow-(--shadow-device) ${wide ? 'lg:mt-0 lg:h-[440px] lg:min-w-0 lg:flex-1' : 'lg:mt-auto lg:h-[25vw] lg:max-h-[370px]'}`}
            >
              <Picture
                j={j}
                lang={lang}
                alt={c.alt}
                first={first && i === 0}
                className={`block h-auto w-full ${wide ? '' : 'lg:h-full lg:object-cover ltr:lg:object-[12%_0] rtl:lg:object-[88%_0]'}`}
              />
            </div>
          </>
        );
        return morph && j.page ? (
          <PageMorph key={j.id} as="article" item name={j.id} to={BASE_PATH + pagePath(lang, j.page)} className={className}>
            {card}
          </PageMorph>
        ) : (
          <article key={j.id} className={className}>
            {card}
          </article>
        );
      })}
    </div>
  );
}

// The home page's examples: the same jobs, smaller and side by side, each
// opening the exhibit further down the page where it can be used. The order is
// the page's own, with the software between the two websites.
const EXAMPLES = [
  { id: 'ellinSite', opens: { href: '#websites', 'data-site': 'ellin' } },
  { id: 'qasa', opens: { href: '#pos' } },
  { id: 'bvSite', opens: { href: '#websites', 'data-site': 'bv' } },
];

export function ExampleCards({ lang, t }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {EXAMPLES.map(({ id, opens }) => {
        const j = job(id);
        return (
          <article key={id} className={`ground ${j.ground} flex flex-col overflow-hidden rounded-card px-5 pt-6 sm:px-7 sm:pt-7`}>
            <h3 className={`${CARD_TITLE} text-[1.5rem]`}>
              <Name>{t.jobs[id].name}</Name>
            </h3>
            <p className="m-0 mt-2 text-pretty">{t.examples.cards[id]}</p>
            <TextLink {...opens} className="mt-1 min-w-11 self-start">
              {t.examples.open}
              <span className="sr-only">: {t.jobs[id].name}</span>
            </TextLink>
            <div className="mt-auto pt-5">
              <div className="h-[220px] overflow-hidden rounded-t-part shadow-(--shadow-device) sm:h-auto lg:aspect-[1200/572]">
                <Picture
                  j={j}
                  lang={lang}
                  alt={t.jobs[id].alt}
                  sizes="(min-width: 1024px) 480px, 90vw"
                  className="block h-full w-full object-cover sm:h-auto ltr:object-[0_0] rtl:object-[100%_0]"
                />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
