import {Node, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, Header, loadBrandFonts} from './brand';
import {PointCard, reveal, stdDashes} from './cmskit';

const RULES = [
  {id: 'model', x: 150, y: 364, eyebrow: 'Model', title: 'Work like Kentico', bullets: ['Channels, content hub, page builder', 'Not headless']},
  {id: 'split', x: 980, y: 364, eyebrow: 'Split', title: 'Code owns shapes, editors own\ncontent', bullets: ['Types and widgets ship in code', 'Anything an editor tunes lives in the database']},
  {id: 'runtime', x: 150, y: 694, eyebrow: 'Runtime', title: 'Goose all the way down', bullets: ['Stack, not heap. One binary.', 'Our own libraries over C deps']},
  {id: 'proof', x: 980, y: 694, eyebrow: 'Proof', title: "Measure, don't guess", bullets: ['Same site on six CMSes', 'Blind UX reviews every release']},
];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const cards = RULES.map(() => createRef<Node>());

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="What Drove It" title="Four Rules" subtitle="Every design call came back to one of these." />
      {RULES.map((rule, i) => (
        <Node ref={cards[i]}>
          <PointCard x={rule.x} y={rule.y} w={790} h={300} eyebrow={rule.eyebrow} title={rule.title} bullets={rule.bullets} />
        </Node>
      ))}
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, RULES.map((rule, i) => [rule.id, [cards[i]()]]));
});
