import { BASE_PATH, SHOTS, pagePath } from '@/lib/site-data';
import PageMorph from '@/components/PageMorph';
import RequestBuilder from '@/components/RequestBuilder';
import Till from '@/components/exhibits/till';
import {
  Band,
  DeviceScreen,
  Heading,
  Icon,
  Lead,
  Name,
  PageTitle,
  RuledList,
  RuledRow,
  TextLink,
} from '@/components/sections';

// Qasa's page: the till itself, working, at full size; then what Qasa does,
// in the words the site already used for it.
export default function Qasa({ lang, t }) {
  const q = t.qasa;
  const c = t.jobs.chrispyPos;
  // The Kurdish page shows the English screen as the mirror; the other two
  // languages show the Kurdish one.
  const mirror = lang === 'ku' ? SHOTS.qasaSell : SHOTS.qasaSellKu;

  return (
    <>
      <Band ground="on-orange" className="!pt-6">
        <TextLink href={pagePath(lang, 'projects')} className="mb-4">
          <Icon name="arrow" className="-scale-x-100 rtl:scale-x-100" />
          {t.projects.title}
        </TextLink>
        {/* A product name, so it stays in Latin in every language. */}
        <PageTitle>
          <span className="ltr-fixed">Qasa POS</span>
        </PageTitle>
        <p className="m-0 mt-4 text-[1.2rem] font-bold">{q.role}</p>
        <Lead className="mt-5">{q.lead}</Lead>
        {/* The till's screen is where the screenshot on Projects lands. */}
        <PageMorph name="qasa" to={BASE_PATH + pagePath(lang, 'projects')} className="mt-10 sm:mt-14">
          {/* The page's title is the h1, so the till's own headings are one
              level higher than on the home page, where it sits under an h2. */}
          <Till lang={lang} t={t} requestHref="#request" headingLevel={2} />
        </PageMorph>
      </Band>

      <Band>
        <RuledList>
          {q.facts.map(([label, value, machine]) => (
            <RuledRow key={label} term={label}>
              <span className={machine ? 'ltr-fixed text-ink' : 'text-ink'}>{value}</span>
            </RuledRow>
          ))}
        </RuledList>
      </Band>

      <Band>
        <Heading>{q.money.heading}</Heading>
        <RuledList className="mt-6">
          {q.money.rows.map(([term, text]) => (
            <RuledRow key={term} term={term}>
              {text}
            </RuledRow>
          ))}
        </RuledList>
      </Band>

      <Band>
        <div className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <DeviceScreen src={mirror.src} width={mirror.width} height={mirror.height} alt={q.rtl.alt} />
          <div>
            <Heading>{q.rtl.heading}</Heading>
            <p className="m-0 mt-5 max-w-[46ch] text-[1.05rem] text-ink-soft">{q.rtl.text}</p>
          </div>
        </div>
      </Band>

      <Band>
        <Heading>{q.inside.heading}</Heading>
        <DeviceScreen
          className="mt-6"
          src={SHOTS.qasaReports.src}
          width={SHOTS.qasaReports.width}
          height={SHOTS.qasaReports.height}
          alt={q.inside.alt}
          caption={q.inside.caption}
        />
        <RuledList className="mt-12">
          {q.inside.rows.map(([term, text]) => (
            <RuledRow key={term} term={term}>
              {text}
            </RuledRow>
          ))}
        </RuledList>
      </Band>

      <Band>
        <Heading>{q.client}</Heading>
        <div className="mt-6 max-w-[60ch]">
          <h3 className="display wd-display m-0 text-[1.3rem] leading-snug font-extrabold rtl:leading-[1.6]">
            <Name>{c.name}</Name>
          </h3>
          <p className="m-0 mt-1 font-semibold">{c.job}</p>
          <p className="m-0 mt-2 text-ink-soft">{c.done}</p>
        </div>
      </Band>

      <RequestBuilder t={t.ticket} r={t.request} />
    </>
  );
}
