import {Node, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, Header, T, loadBrandFonts} from './brand';
import {Bar, Box, K, Label, Pill, Stat, reveal, stdDashes} from './cmskit';

const ROWS: [string, number, string][] = [['Payload', 27, '~27'], ['Umbraco', 8, '~8'], ['goose-cms', 7, '~7'], ['Drupal', 2, '~2'], ['Wagtail', 1.5, '~1.5'], ['WordPress', 0.1, '0.1']];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const chart = createRef<Node>();
  const score = createRef<Node>();
  const edits = createRef<Node>();
  const why = createRef<Node>();

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="The Catch" title="What It Costs" subtitle="Compiled means fast to run, slower to change." />
      <Node ref={chart}>
        <Box x={150} y={380} w={1000} h={470} />
        <Label x={190} y={408} text="Template change visible, seconds" />
        {ROWS.map(([name, value, label], i) => {
          const y = 474 + i * 62;
          const w = Math.max(8, (480 * value) / 27);
          const us = name === 'goose-cms';
          return (
            <Node>
              <T text={name} x={190} y={y + 4} size={26} weight={us ? 700 : 600} color={us ? C.pink : C.white} lineHeight={32} />
              <Bar x={370} y={y} w={w} h={40} fill={us ? C.pink : K.next} />
              <T text={label} x={370 + w + 14} y={y + 5} size={24} weight={600} color={us ? C.pink : K.light} lineHeight={30} />
            </Node>
          );
        })}
      </Node>
      <Node ref={score}>
        <Stat x={1190} y={380} title="Editor score" big="4" unit="/ 5" rest="Best of six. Others: 3 to 3.5" />
      </Node>
      <Node ref={edits}>
        <Box x={1190} y={680} w={580} h={170} />
        <Label x={1230} y={708} text="Content edits" />
        <T text={'Instant. Only code changes\nneed a build.'} x={1230} y={758} size={26} weight={600} lineHeight={34} />
      </Node>
      <Node ref={why}>
        <Pill y={890} text="You pay at build time, so visitors never pay at request time." />
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['rebuild', [chart()]],
    ['score', [score()]],
    ['edits', [edits()]],
    ['trade', [why()]],
  ]);
});
