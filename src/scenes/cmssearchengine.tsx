import {Node, Rect, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, Header, T, loadBrandFonts} from './brand';
import {Arrow, Box, K, Label, Mono, Tile, reveal, stdDashes} from './cmskit';

const FILES = ['.trm', '.pst', '.pos', '.nrm', '.liv'];
const FACTS: [string, string][] = [
  ['Crash-safe', 'Commit point written last. A crash\nleaves the last commit readable.'],
  ['Deletes', 'A bitmap per segment.\nFiles never change.'],
  ['Merges', 'Tiered, like Lucene.\nSmall segments roll up.'],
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
      <Header items={head} kind="compact" eyebrow="goose-search" title="Built Like Lucene" subtitle="Immutable segments, memory-mapped. Written in Goose, no dependencies." />
      <Node ref={writer}>
        <Tile x={150} y={420} w={300} h={150} text="Writer" sub="buffers new docs" fill={K.blue} size={30} subSize={20} />
      </Node>
      <Node ref={segments}>
        <Arrow x1={450} x2={540} y={495} />
        <Box x={540} y={380} w={700} h={380} />
        <Label x={580} y={404} text="Segments, never rewritten" />
        {[1, 2, 3].map((n, i) => (
          <Node>
            <Rect x={580} y={456 + i * 92} width={620} height={76} radius={12} fill={K.code} anchor={[-1, -1]} />
            <Mono x={600} y={478 + i * 92} text={`_${n}`} size={24} />
            {FILES.map((file, j) => (
              <Node>
                <Rect x={647 + j * 81} y={477 + i * 92} width={63} height={34} radius={8} fill={C.panel} anchor={[-1, -1]} />
                <Mono x={657 + j * 81} y={482 + i * 92} text={file} size={18} color={K.light} />
              </Node>
            ))}
          </Node>
        ))}
      </Node>
      <Node ref={readers}>
        <Arrow x1={1240} x2={1330} y={495} />
        <Tile x={1330} y={420} w={440} h={150} text="Readers" sub="memory-map, any thread" fill={C.cyan} color={C.ink} size={30} subSize={20} />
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
