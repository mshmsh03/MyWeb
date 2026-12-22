import './blocks.css';
import { BLOCKS, ON_YELLOW, SHAPES, place } from './shapes';

const FACES = ['tp', 'ft', 'lt', 'rt'];

// Where every block goes in every shape, as one stylesheet: block 3 of any set
// on the page has the class b3, and finds its place in the shape called for in
// --idea, --found and the rest. Written into the page once, however many sets
// are drawn.
const PLACES = BLOCKS.map(
  (_, i) => `.b${i}{${Object.entries(SHAPES).map(([name, blocks]) => `--${name}:${place(blocks[i])}`).join(';')}}`,
).join('');

export function BlockPlaces() {
  return <style dangerouslySetInnerHTML={{ __html: PLACES }} />;
}

// One set of blocks. Which shape it takes is up to CSS (blocks.css): the
// choice in the strip for the large set, `data-shape` round it for a small
// one, so it works before any script runs. A picture made of elements: whoever
// draws it hides it from assistive technology.
export default function Blocks() {
  return (
    <>
      <span className="contact" />
      {BLOCKS.map((colour, i) => (
        <span key={i} className={`bk bk-${colour} b${i}`} data-on-yellow={ON_YELLOW[i]}>
          {FACES.map((f) => (
            <span key={f} className={f} />
          ))}
        </span>
      ))}
    </>
  );
}
