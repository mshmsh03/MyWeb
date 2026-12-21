import { JOBS, KINDS } from '@/lib/jobs';
import RequestBuilder from '@/components/RequestBuilder';
import WorkCards from '@/components/WorkCards';
import { Band, Heading, Lead, Name, PageTitle, RULE_ROW, RULED } from '@/components/sections';

// The work: large cards for the jobs with a real picture, then every other job
// as a line under its group. A job moves up to a card when a picture of it is
// added to the repository.
export default function Projects({ lang, t }) {
  const lined = JOBS.filter((j) => !j.shot);
  return (
    <>
      <Band rule={false} className="!pt-8 sm:!pt-12">
        <PageTitle>{t.projects.title}</PageTitle>
        <Lead className="mt-5 mb-8 sm:mb-12">{t.projects.lead}</Lead>
        <WorkCards lang={lang} t={t} level={2} morph first />

        {KINDS.map((kind) => (
          <div key={kind} className="mt-14 grid gap-x-12 gap-y-4 sm:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
            <Heading small>{t.projects.groups[kind]}</Heading>
            <ul className={`@container list-none p-0 ${RULED}`}>
              {lined
                .filter((j) => j.kind === kind)
                .map((j) => {
                  const c = t.jobs[j.id];
                  return (
                    <li
                      key={j.id}
                      className={`grid gap-x-10 gap-y-2 ${RULE_ROW} @2xl:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] @2xl:items-baseline`}
                    >
                      <div>
                        <h3 className="display wd-display m-0 text-[1.15rem] leading-snug font-extrabold rtl:leading-[1.6]">
                          <Name>{c.name}</Name>
                        </h3>
                        <p className="m-0 font-semibold text-pretty">{c.job}</p>
                      </div>
                      <p className="m-0 max-w-[60ch] text-pretty text-ink-soft">{c.done}</p>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </Band>

      <RequestBuilder t={t.ticket} r={t.request} />
    </>
  );
}
