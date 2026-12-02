import {Node, Txt, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, HEAD, Header, LegendItem, T, loadBrandFonts} from './brand';
import {Bar, Box, K, Label, Note, PointCard, reveal, stdDashes} from './cmskit';

const GROUPS: [string, number, number, string][] = [
  ['1 core each', 13877, 7062, '2.0x'],
  ['goose 4 workers, Lucene all cores', 44814, 21404, '2.1x'],
  ['goose 10 workers, Lucene all cores', 64529, 21404, '3.0x'],
];
const MAX = 64529;
const fmt = (n: number) => n.toLocaleString('en-US');

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const chart = createRef<Node>();
  const groups = GROUPS.map(() => createRef<Node>());
  const why = createRef<Node>();

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="The Test" title="goose-search vs Lucene" subtitle="Same site. 60 different searches, so the cache mostly misses." />
      <Node ref={chart}>
        <Box x={150} y={364} w={1180} h={600} />
        <Label x={190} y={392} text="Searches per second" />
        <LegendItem x={880} y={392} color={C.cyan} text="goose-search" />
        <LegendItem x={1090} y={392} color={K.next} text="Lucene" />
      </Node>
      {GROUPS.map(([label, goose, lucene, ratio], i) => {
        const y = 456 + i * 166;
        const gw = (760 * goose) / MAX;
        const lw = (760 * lucene) / MAX;
        return (
          <Node ref={groups[i]}>
            <T text={label} x={190} y={y} size={22} weight={600} color={K.light} lineHeight={28} />
            <Bar x={190} y={y + 40} w={gw} h={36} fill={C.cyan} />
            <T text={fmt(goose)} x={190 + gw + 14} y={y + 42} size={22} weight={600} color={C.cyan} lineHeight={30} />
            <Bar x={190} y={y + 86} w={lw} h={36} fill={K.next} />
            <T text={fmt(lucene)} x={190 + lw + 14} y={y + 88} size={22} weight={600} color={K.light} lineHeight={30} />
            <Txt text={ratio} x={1290} y={y + 56} anchor={[1, -1]} fontFamily={HEAD} fontSize={40} fontWeight={800} fill={C.cyan} lineHeight={48} />
          </Node>
        );
      })}
      <Node ref={why}>
        <PointCard x={1370} y={364} w={400} h={600} eyebrow="Why we built it" title={'SQLite FTS5\nlost'} bullets={['FTS5 on 4 workers:\n16,140/s', 'Lucene: 21,404/s', 'goose-search:\n44,814/s']} />
        <Note x={150} y={990} text="Lucene = Umbraco 17's Examine (Lucene.NET). Full search page over HTTP, 32 connections, Apple M5." size={20} />
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['single', [chart(), groups[0]()]],
    ['four', [groups[1]()]],
    ['ten', [groups[2]()]],
    ['fts5', [why()]],
  ]);
});
