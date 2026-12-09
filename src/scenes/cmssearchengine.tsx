import {Node, Rect, Txt, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {BODY, C, Header, T, loadBrandFonts} from './brand';
import {Arrow, Box, K, Label, Tile, reveal, stdDashes} from './cmskit';

const FACTS: [string, string][] = [
  ['Crash-proof', 'A crash or power cut can\'t\ncorrupt it. Saved work stays.'],
  ['Deleting', 'Marks an entry as gone.\nNothing gets rewritten.'],
  ['Tidying up', 'Small batches get combined\nin the background.'],
];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const writer = createRef<Node>();
  const segments = createRef<Node>();
  const readers = createRef<Node>();
  const facts = createRef<Node>();

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="goose-search" title="How My Search Works" subtitle="Built the same way as Lucene. Written in Goose." />
      <Node ref={writer}>
        <Tile x={150} y={420} w={300} h={150} text="New content" sub="collected as you publish" fill={K.blue} size={30} subSize={20} />
      </Node>
      <Node ref={segments}>
        <Arrow x1={450} x2={540} y={495} />
        <Box x={540} y={380} w={700} h={380} />
        <Label x={580} y={404} text="Saved in sealed batches" />
        {[1, 2, 3].map((n, i) => (
          <Node>
            <Rect x={580} y={456 + i * 92} width={620} height={76} radius={12} fill={K.code} anchor={[-1, -1]} />
            <T text={`Batch ${n}`} x={604} y={480 + i * 92} size={26} weight={700} color={C.white} lineHeight={32} />
            <Txt text="sealed, never edited" x={1176} y={482 + i * 92} anchor={[1, -1]} fontFamily={BODY} fontSize={22} fontWeight={500} fill={K.light} />
          </Node>
        ))}
      </Node>
      <Node ref={readers}>
        <Arrow x1={1240} x2={1330} y={495} />
        <Tile x={1330} y={420} w={440} h={150} text="Searches" sub="lots at once, no waiting" fill={C.cyan} color={C.ink} size={30} subSize={20} />
      </Node>
      <Node ref={facts}>
        {FACTS.map(([title, text], i) => (
          <Node>
            <Box x={150 + i * 550} y={800} w={520} h={170} />
            <T text={title} x={182 + i * 550} y={822} size={28} weight={700} lineHeight={34} />
            <T text={text} x={182 + i * 550} y={868} size={22} weight={500} color={K.light} lineHeight={31} />
          </Node>
        ))}
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['writer', [writer()]],
    ['segments', [segments()]],
    ['readers', [readers()]],
    ['facts', [facts()]],
  ]);
});
