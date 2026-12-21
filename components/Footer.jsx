import { EMAIL, MOTTO, PHONE_DISPLAY, PHONE_HREF } from '@/lib/site-data';

// The foot of the page: the motto, and the two ways to reach him that
// work from anywhere. Email and phone are machine strings, so they stay in the
// Latin face and LTR in every language.
export default function Footer() {
  return (
    <footer className="bg-graphite py-9 text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
        <p lang="en" className="ltr-fixed wd-display m-0 text-[1.05rem] font-extrabold">
          {MOTTO}
        </p>
        <p className="m-0 flex flex-wrap items-center gap-x-6 text-[0.95rem]">
          <a href={`mailto:${EMAIL}`} className="ltr-fixed py-2.5 underline-offset-4 focus-visible:outline-white hover:underline">
            {EMAIL}
          </a>
          <a href={PHONE_HREF} className="ltr-fixed py-2.5 underline-offset-4 focus-visible:outline-white hover:underline">
            {PHONE_DISPLAY}
          </a>
        </p>
      </div>
    </footer>
  );
}
