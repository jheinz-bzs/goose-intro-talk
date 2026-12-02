import {Node, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, Header, T, loadBrandFonts} from './brand';
import {Bar, Box, K, Label, Note, Stat, reveal, stdDashes} from './cmskit';

const ROWS: [string, number][] = [['goose-cms', 111659], ['Umbraco', 18976], ['Drupal', 2364], ['Wagtail', 170], ['WordPress', 139], ['Payload', 62]];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const chart = createRef<Node>();
  const memory = createRef<Node>();
  const start = createRef<Node>();

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="The Payoff" title="goose-cms vs the Field" subtitle="Same site on six CMSes. Same machine." />
      <Node ref={chart}>
        <Box x={150} y={380} w={1000} h={580} />
        <Label x={190} y={408} text="Home page, req/s" />
        {ROWS.map(([name, value], i) => {
          const y = 480 + i * 76;
          const w = Math.max(8, (620 * value) / 111659);
          const us = i === 0;
          return (
            <Node>
              <T text={name} x={190} y={y + 4} size={26} weight={us ? 700 : 600} color={us ? C.cyan : C.white} lineHeight={32} />
              <Bar x={370} y={y} w={w} h={40} fill={us ? C.cyan : K.next} />
              <T text={value.toLocaleString('en-US')} x={370 + w + 14} y={y + 5} size={24} weight={600} color={us ? C.cyan : K.light} lineHeight={30} />
            </Node>
          );
        })}
        <Note x={150} y={984} text="Quillfern test site, SQLite, production mode, 32 connections. Apple M5. goose-cms 1.19." size={20} />
      </Node>
      <Node ref={memory}>
        <Stat x={1190} y={380} title="Idle memory" big="22" unit="MB" rest="Others: 107 to 591 MB" />
      </Node>
      <Node ref={start}>
        <Stat x={1190} y={680} title="Start to first page" big="0.6" unit="s" rest="Others: 0.8 to 3.5 s" />
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['throughput', [chart()]],
    ['memory', [memory()]],
    ['startup', [start()]],
  ]);
});
