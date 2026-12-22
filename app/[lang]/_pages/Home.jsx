import { pagePath } from '@/lib/site-data';
import Showroom from '@/components/showroom/Showroom';
import Clients from '@/components/Clients';
import RequestBuilder from '@/components/RequestBuilder';
import { ExampleCards } from '@/components/WorkCards';
import SiteViewer from '@/components/exhibits/viewer';
import Till from '@/components/exhibits/till';
import { Band, Button, Heading, Icon, Lead, Name, RuledList, RuledRow } from '@/components/sections';

export default function Home({ lang, t }) {
  const e = t.examples;
  return (
    <>
      <Showroom t={t} />

      <Clients lang={lang} t={t} />

      {/* The work: the ones that can be opened here as cards, the others as
          lines, and below them the two exhibits the cards open. */}
      <Band id="work" rule={false} className="!pt-0">
        <Heading focusable>{e.title}</Heading>
        <Lead className="mt-4 text-pretty">{e.lead}</Lead>
        <div className="mt-8 sm:mt-10">
          <ExampleCards lang={lang} t={t} />
        </div>
        <RuledList className="mt-8">
          {e.rows.map(([name, text]) => (
            <RuledRow key={name} term={<Name>{name}</Name>}>
              {text}
            </RuledRow>
          ))}
        </RuledList>
        <Button href={pagePath(lang, 'projects')} className="mt-8">
          {t.home.allJobs}
          <Icon name="arrow" />
        </Button>
      </Band>

      <Band id="websites" ground="on-green">
        <Heading focusable>{e.sites.title}</Heading>
        <Lead className="mt-4 text-pretty">{e.sites.text}</Lead>
        <div className="mt-10 sm:mt-12">
          <SiteViewer lang={lang} t={t} requestHref="#request" />
        </div>
      </Band>

      <Band id="pos" ground="on-orange">
        <Heading focusable>{e.till.title}</Heading>
        <Lead className="mt-4 text-pretty">{e.till.text}</Lead>
        <div className="mt-10 sm:mt-12">
          <Till lang={lang} requestHref="#request" />
        </div>
      </Band>

      <RequestBuilder t={t.ticket} r={t.request} />
    </>
  );
}
