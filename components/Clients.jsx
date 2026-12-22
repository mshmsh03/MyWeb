import './clients.css';
import { asset } from '@/lib/site-data';
import { CLIENTS, logo, logoSize } from '@/lib/clients';
import { Band, Heading, Name } from './sections';

// The clients, each with their logo on the front of a pale block. The name is
// written under it, so the block is a picture and is left out of the reading
// order.
export default function Clients({ lang, t }) {
  return (
    <Band id="clients" rule={false}>
      <Heading>{t.clients.title}</Heading>
      <ul className="clients">
        {CLIENTS.map((c) => {
          const [width, height] = logoSize(c, lang);
          const { name, work } = t.clients.items[c.id];
          return (
            <li key={c.id}>
              <span className="stand" aria-hidden="true">
                <span className="dev">
                  <span className="dev-pose">
                    <span className="contact" />
                    <span className="stand-tp" />
                    <span className="stand-lt" />
                    <span className="stand-rt" />
                    <span className="stand-ft">
                      <img src={asset(logo(c, lang))} width={width} height={height} alt="" loading="lazy" decoding="async" />
                    </span>
                  </span>
                </span>
              </span>
              <h3 className="display wd-display m-0 text-[1.15rem] leading-snug font-extrabold rtl:leading-[1.6]">
                <Name>{name}</Name>
              </h3>
              <p className="m-0 mt-0.5 text-[0.95rem] leading-normal text-pretty text-ink-soft rtl:leading-[1.75]">{work}</p>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
