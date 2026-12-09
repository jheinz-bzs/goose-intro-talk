import {Node, Rect, makeScene2D} from '@canvas-commons/2d';
import {all, beginSlide, createRef, createRefArray, createSignal, delay, easeOutCubic} from '@canvas-commons/core';
import {C, Header, Svg, T, enter, hide, leave, loadBrandFonts, rise} from './brand';
import {Box, K, Label, Note, PointCard, stdDashes} from './cmskit';

const STEPS = [
  {id: 'fts5', label: "SQLite's built-in search", value: 6870, fill: K.next},
  {id: 'index', label: '+ my own search engine', value: 8030, fill: K.blue},
  {id: 'menu', label: '+ cached site menu', value: 24622, fill: K.blue},
  {id: 'results', label: '+ results stored in the index', value: 48423, fill: C.cyan},
];
const MAX = 48423;

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const chart = createRef<Node>();
  const rule = createRef<Node>();
  const foot = createRef<Node>();
  const steps = STEPS.map((step, i) => ({...step, y: 460 + i * 108, width: createSignal(0), shown: createSignal(0), row: createRef<Node>()}));

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="Optimizing the Search Page" title="Profile First" subtitle="The search was 1 µs of a 150 µs page. So I sped up the page." />
      <Node ref={chart}>
        <Box x={150} y={364} w={1080} h={560} />
        <Label x={190} y={392} text="Search pages served per second" />
      </Node>
      {steps.map(step => (
        <Node ref={step.row}>
          <T text={step.label} x={190} y={step.y + 14} size={24} weight={700} lineHeight={32} />
          <Rect x={640} y={step.y + 8} width={step.width} height={44} radius={10} fill={step.fill} anchor={[-1, -1]} />
          <Svg text={step.value.toLocaleString('en-US')} x={() => 640 + step.width() + 14} y={step.y + 39} size={24} weight={600} opacity={step.shown} />
        </Node>
      ))}
      <Node ref={rule}>
        <PointCard x={1270} y={364} w={500} h={300} eyebrow="Rule" title={"Cache only what's\nsafe"} bullets={['Cleared on every publish', 'Never drafts or previews']} />
      </Node>
      <Node ref={foot}>
        <Note x={150} y={950} text="Whole search page over HTTP, 4 workers, one repeated query." />
      </Node>
    </Node>,
  );
  const dashes = stdDashes(stage());
  hide([...head, chart(), rule(), foot(), ...steps.map(step => step.row())]);
  yield* enter(dashes, [...head, chart()]);
  yield* beginSlide('intro');
  for (const step of steps) {
    yield* all(rise([step.row()], 0, 0.3), step.width(Math.max(10, (400 * step.value) / MAX), 0.6, easeOutCubic), delay(0.3, step.shown(1, 0.3)));
    if (step.id === 'results') yield* rise([foot()]);
    yield* beginSlide(step.id);
  }
  yield* rise([rule()]);
  yield* beginSlide('rule');
  yield* leave(stage());
});
