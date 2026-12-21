import { pagePath } from '@/lib/site-data';
import Showroom, { DEVICES } from '@/components/showroom/Showroom';
import RequestBuilder from '@/components/RequestBuilder';
import WorkCards from '@/components/WorkCards';
import SiteViewer from '@/components/exhibits/viewer';
import Till from '@/components/exhibits/till';
import Teardown from '@/components/exhibits/teardown';
import { Band, Button, Heading, Icon, Lead } from '@/components/sections';

// What each device of the first screen opens: its working exhibit.
const EXHIBITS = { websites: SiteViewer, pos: Till, hardware: Teardown };

export default function Home({ lang, t }) {
  return (
    <>
      <Showroom lang={lang} t={t} />

      {/* One section per device, on the device's own ground: what the service
          is, then the exhibit that shows it working. The heading takes focus
          when a device is opened. */}
      {DEVICES.map(({ id, ground }, i) => {
        const service = t.services[i];
        const Exhibit = EXHIBITS[id];
        return (
          <Band key={id} id={id} ground={ground}>
            <Heading focusable>{service.title}</Heading>
            <Lead className="mt-4">{service.text}</Lead>
            <div className="mt-10 sm:mt-12">
              <Exhibit lang={lang} t={t} requestHref="#request" />
            </div>
          </Band>
        );
      })}

      <Band id="work" rule={false}>
        <Heading>{t.projects.title}</Heading>
        <div className="mt-8 sm:mt-10">
          <WorkCards lang={lang} t={t} />
        </div>
        <Button href={pagePath(lang, 'projects')} className="mt-8">
          {t.home.allJobs}
          <Icon name="arrow" />
        </Button>
      </Band>

      <RequestBuilder t={t.ticket} r={t.request} />
    </>
  );
}
