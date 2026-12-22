import './showroom.css';
import { NAME } from '@/lib/site-data';
import { NEEDS } from '@/lib/needs';
import { requestLinkProps } from '@/lib/request';
import Blocks, { BlockPlaces } from './Blocks';
import ShowroomStage from './ShowroomStage';

const BUTTON = 'inline-flex min-h-13 items-center justify-center rounded-part px-6 text-center font-bold transition-colors';

// The first screen: a set of blocks in front of the name, and a strip that
// asks what the visitor needs. Each answer builds the same blocks into
// something else. The strip is a radio group and the choice is read by CSS
// (:has, in showroom.css and blocks.css), so it works before any script runs,
// and without it. ShowroomStage adds the pointer tilt once it has loaded.
export default function Showroom({ t }) {
  const [first, ...rest] = NAME.split(' ');
  const { ask, needs, start, examples } = t.showroom;
  return (
    <ShowroomStage className="ground showroom on-sun">
      <BlockPlaces />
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

        <div className="show-stage" aria-hidden="true">
          <span className="dev">
            <span className="dev-pose">
              <Blocks />
            </span>
          </span>
        </div>

        <fieldset className="show-pick">
          <legend>{ask}</legend>
          <div className="show-tiles">
            {NEEDS.map(({ id }, i) => (
              <label key={id} className="show-tile">
                <input type="radio" name="on-show" value={id} defaultChecked={i === 0} className="sr-only" />
                <span className="show-tile-face">
                  <span className="show-tile-name">{needs[id].tile}</span>
                  <span className="show-mini" aria-hidden="true">
                    <span className="dev">
                      <span className="dev-pose" data-shape={id}>
                        <Blocks />
                      </span>
                    </span>
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {NEEDS.map(({ id, need }) => (
          <div key={id} className="show" data-show={id}>
            <div className="show-say">
              <h2 className="display m-0">{needs[id].title}</h2>
              <p className="m-0 mt-2">{needs[id].text}</p>
            </div>
            <div className="show-act">
              <a {...requestLinkProps('#request', need)} className={`${BUTTON} bg-action text-on-action hover:bg-action-lit`}>
                {start}
              </a>
              <a href="#work" className={`${BUTTON} shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-ink/10`}>
                {examples}
              </a>
            </div>
          </div>
        ))}
      </div>
    </ShowroomStage>
  );
}
