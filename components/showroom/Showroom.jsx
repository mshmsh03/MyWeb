import './devices.css';
import './showroom.css';
import { NAME } from '@/lib/site-data';
import { requestLinkProps } from '@/lib/request';
import ShowroomStage from './ShowroomStage';
import { Laptop, Till, Tower } from './devices';

// What is on show: each device, the exhibit it opens, the need it fills in on
// the request builder, and the ground it and its section stand on.
export const DEVICES = [
  { id: 'websites', need: 'website', kind: 'laptop', ground: 'on-sun', Device: Laptop },
  { id: 'pos', need: 'pos', kind: 'till', ground: 'on-orange', Device: Till },
  { id: 'hardware', need: 'repair', kind: 'tower', ground: 'on-green', Device: Tower },
];

const BUTTON = 'inline-flex min-h-13 items-center justify-center rounded-part px-6 text-center font-bold transition-colors';

// The first screen: one large device in front of the name, and a strip to
// choose which. The strip is a radio group and the choice is read by CSS
// (:has, in showroom.css), so it works before any script runs, and without
// it. ShowroomStage adds the pointer tilt and the transition into an exhibit
// once it has loaded; until then those are plain links.
export default function Showroom({ lang, t }) {
  const [first, ...rest] = NAME.split(' ');
  return (
    <ShowroomStage className="ground showroom on-sun">
      <div className="wrap show-grid">
        <span className="show-floor" aria-hidden="true" />

        <div className="show-name">
          <p className="show-role">{t.role}</p>
          {/* The first name, as wide as the page. The rest of it is in the
              header, on the same screen. */}
          <h1 className="giant">
            <span className="ltr-fixed">
              {first}
              <span className="sr-only"> {rest.join(' ')}</span>
            </span>
          </h1>
        </div>

        <fieldset className="show-pick">
          <legend className="sr-only">{t.menu.services}</legend>
          {DEVICES.map(({ id, kind, ground, Device }, i) => (
            <label key={id} className={`show-tile ${ground}`}>
              <input type="radio" name="on-show" value={id} defaultChecked={i === 0} className="sr-only" />
              <span className="show-tile-face">
                <span className="show-tile-name">{t.showroom.devices[id]}</span>
                <span className="show-mini" aria-hidden="true">
                  <span className="dev">
                    <span className={`dev-pose dev-${kind}`}>
                      <Device lang={lang} mini />
                    </span>
                  </span>
                </span>
              </span>
            </label>
          ))}
        </fieldset>

        {DEVICES.map(({ id, need, kind, Device }) => {
          const show = t.showroom.show[id];
          return (
            <div key={id} className="show" data-show={id}>
              {/* The device opens its exhibit too, for whoever reaches for it
                  first. "Try it" beside it says the same in words, so this
                  link is left out of the reading order. */}
              <a href={`#${id}`} className="show-stage" data-device={id} tabIndex={-1} aria-hidden="true">
                <span className={`dev dev-size-${kind}`}>
                  <span className={`dev-pose dev-${kind}`}>
                    <span className="dev-spin">
                      <Device lang={lang} />
                    </span>
                  </span>
                </span>
              </a>
              <div className="show-say">
                <h2 className="display m-0">{show.title}</h2>
                <p className="m-0 mt-2">{show.text}</p>
              </div>
              <div className="show-act">
                <a {...requestLinkProps('#request', need)} className={`${BUTTON} bg-action text-on-action hover:bg-action-lit`}>
                  {t.showroom.start}
                </a>
                <a href={`#${id}`} data-device={id} className={`${BUTTON} shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-ink/10`}>
                  {t.showroom.open}
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </ShowroomStage>
  );
}
