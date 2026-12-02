import {Node, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, Header, T, loadBrandFonts} from './brand';
import {Box, K, Label, Tile, reveal, stdDashes} from './cmskit';

const ZONES: [number, string[]][] = [[244, ['Hero', 'Text']], [664, ['Image']]];
const ALSO: [string, string][] = [
  ['Channels', 'many sites, one admin'],
  ['Content hub', 'reusable items and media'],
  ['Taxonomies', 'fixed lists editors pick from'],
  ['Search indexes', 'editors choose what is indexed'],
];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const area = createRef<Node>();
  const section = createRef<Node>();
  const widgets = createRef<Node>();
  const also = createRef<Node>();

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="The Model" title="Borrowed From Kentico" subtitle="Pages are built from nested slots. All of them are code." />
      <Node ref={area}>
        <Box x={150} y={364} w={1000} h={620} />
        <Label x={190} y={390} text="Page type · area" size={22} />
        <Box x={190} y={436} w={920} h={508} r={16} stroke={C.cyan} lineWidth={3} dash={[12, 8]} />
      </Node>
      <Node ref={section}>
        <Label x={220} y={462} text="Section · two columns" size={20} color={C.mint} />
        <Box x={220} y={500} w={860} h={300} r={14} fill={K.code} />
        {ZONES.map(([zx]) => (
          <Node>
            <Label x={zx} y={520} text="Zone" size={18} color={K.dim} />
            <Box x={zx} y={550} w={392} h={226} r={12} stroke={K.next} lineWidth={2} dash={[8, 6]} />
          </Node>
        ))}
        <Box x={220} y={824} w={860} h={96} r={14} stroke={K.next} lineWidth={2} dash={[8, 6]} />
        <T text="+ section" x={650} y={872} size={24} weight={600} color={K.light} lineHeight={30} center />
      </Node>
      <Node ref={widgets}>
        {ZONES.flatMap(([zx, names]) => names.map((name, j) => <Tile x={zx + 20} y={570 + j * 98} w={352} h={84} text={name} fill={C.cyan} color={C.ink} size={26} r={10} />))}
      </Node>
      <Node ref={also}>
        <Box x={1190} y={364} w={580} h={620} />
        <Label x={1230} y={392} text="Also from Kentico" />
        {ALSO.map(([name, what], i) => (
          <Node>
            <T text={name} x={1230} y={452 + i * 128} size={30} weight={700} lineHeight={37} />
            <T text={what} x={1230} y={452 + i * 128 + 43} size={22} weight={500} color={K.light} lineHeight={27} />
          </Node>
        ))}
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['area', [area()]],
    ['section', [section()]],
    ['widgets', [widgets()]],
    ['also', [also()]],
  ]);
});
