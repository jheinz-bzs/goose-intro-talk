import {Node, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, Header, T, loadBrandFonts} from './brand';
import {Box, K, Mono, Note, Pill, reveal, stdDashes} from './cmskit';

const LIBS: [string, string][] = [
  ['goose-search', 'Lucene-style index: segments,\nmemory-mapped, BM25F'],
  ['goose-image', 'resize, crop, strip EXIF'],
  ['goose-blob', 'media on disk or S3'],
  ['goose-unicode', 'slugs, folding, lookalike checks'],
  ['goose-sqlite', 'the content store'],
  ['goose-postgres', 'next: several servers'],
];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const rows = [createRef<Node>(), createRef<Node>()];
  const why = createRef<Node>();

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="Goose All the Way Down" title="Our Own Libraries" subtitle="When the CMS needed something, we wrote it in Goose." />
      {rows.map((row, r) => (
        <Node ref={row}>
          {LIBS.slice(r * 3, r * 3 + 3).map(([name, what], i) => {
            const x = 150 + i * 550;
            const y = 364 + r * 220;
            return (
              <Node>
                <Box x={x} y={y} w={520} h={190} />
                <Mono x={x + 36} y={y + 34} text={name} size={28} />
                <T text={what} x={x + 36} y={y + 88} size={24} weight={500} color={K.light} lineHeight={32.4} />
              </Node>
            );
          })}
        </Node>
      ))}
      <Node ref={why}>
        <Pill y={824} text="House rule: keep data on the stack. The heap only when nothing else works." />
        <Note x={150} y={916} text="Only C dependencies: SQLite and libcurl." size={24} />
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['row1', [rows[0]()]],
    ['row2', [rows[1]()]],
    ['stack', [why()]],
  ]);
});
