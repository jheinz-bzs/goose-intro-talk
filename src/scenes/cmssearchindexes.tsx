import {Node, Rect, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, Header, T, loadBrandFonts} from './brand';
import {Box, K, Label, Mono, Pill, Tile, reveal, stdDashes} from './cmskit';

const ROWS: [string, string][] = [['Sites', 'Main, Blog'], ['Include', '/docs and everything under it'], ['Exclude', '/docs/drafts'], ['Types', 'Page, Blog post, Author']];
const FIELDS: [string, string][] = [['@title', 'weight 10 · title'], ['body', 'weight 1 · content'], ['date', 'weight – · date']];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const index = createRef<Node>();
  const fields = createRef<Node>();
  const engine = createRef<Node>();
  const why = createRef<Node>();

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="Search" title="Indexes You Configure" subtitle="Like Kentico: several indexes, each set up in the admin." />
      <Node ref={index}>
        <Box x={150} y={364} w={1000} h={560} />
        <Label x={190} y={392} text="Index: site" />
        {ROWS.map(([label, value], i) => (
          <Node>
            <Rect x={190} y={446 + i * 70} width={920} height={56} radius={10} fill={K.deep} anchor={[-1, -1]} />
            <T text={label} x={212} y={460 + i * 70} size={22} weight={600} color={K.dim} lineHeight={28} />
            <T text={value} x={366} y={459 + i * 70} size={24} weight={600} lineHeight={30} />
          </Node>
        ))}
      </Node>
      <Node ref={fields}>
        <Label x={190} y={736} text="Blog post fields" size={22} />
        {FIELDS.map(([name, what], i) => (
          <Node>
            <Rect x={190 + i * 312} y={776} width={292} height={110} radius={12} fill={K.deep} anchor={[-1, -1]} />
            <Mono x={210 + i * 312} y={792} text={name} size={24} />
            <T text={what} x={210 + i * 312} y={837} size={20} weight={500} color={K.light} lineHeight={25} />
          </Node>
        ))}
      </Node>
      <Node ref={engine}>
        <Box x={1190} y={364} w={580} h={560} />
        <Label x={1230} y={392} text="Pick an engine" />
        <Tile x={1230} y={446} w={500} h={110} text="SQLite FTS5" sub="inside the database" fill={K.code} size={28} subSize={20} />
        <Tile x={1230} y={586} w={500} h={110} text="goose-search" sub="a folder beside it" fill={C.cyan} color={C.ink} size={28} subSize={20} />
        <T text={'Same hits, same order.\nTested on every change.'} x={1230} y={726} size={24} weight={600} lineHeight={34} />
      </Node>
      <Node ref={why}>
        <Pill y={954} text="Rebuilds run in the background. The old index answers until the new one is ready." />
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['index', [index()]],
    ['fields', [fields()]],
    ['engine', [engine()]],
    ['rebuild', [why()]],
  ]);
});
