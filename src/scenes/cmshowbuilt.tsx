import {Line, Node, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, HEAD, Header, T, loadBrandFonts} from './brand';
import {Arrow, Box, K, Note, Pill, Tile, reveal, stdDashes} from './cmskit';

const ROLES: [string, string][] = [
  ['Goldfish', 'No memory, browser only.\nTrips where a new user would.'],
  ['Elephant', 'Knows the whole admin.\nRuns full tasks, finds\nscreens that disagree.'],
  ['Blind editor', 'Edits a real site. No docs\nuntil stuck, never the code.'],
  ['Dev + editor', 'Two agents build one site\nusing every feature.'],
];
const FLOW: [string, string, string, string][] = [
  ['Findings', 'in an artifact', '#163470', C.white],
  ['Fix agents', 'in parallel', '#3F64C8', C.white],
  ['Demo site', 'click it first', '#163470', C.white],
  ['Test suite', 'then release', C.cyan, C.ink],
];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const roles = ROLES.map(() => createRef<Node>());
  const flow = createRef<Node>();
  const stop = createRef<Node>();

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="How We Tested It" title="Agents as Users" subtitle="Reviewers that click through the admin, not read the code." />
      {ROLES.map(([name, text], i) => (
        <Node ref={roles[i]}>
          <Box x={150 + i * 412} y={364} w={384} h={250} />
          <T text={name} x={182 + i * 412} y={392} size={32} weight={800} font={HEAD} color={C.cyan} lineHeight={40} />
          <T text={text} x={182 + i * 412} y={446} size={22} weight={500} color={K.light} lineHeight={30} />
        </Node>
      ))}
      <Node ref={flow}>
        {FLOW.map(([title, sub, fill, color], i) => (
          <Node>
            <Tile x={150 + i * 412} y={664} w={330} h={120} text={title} sub={sub} fill={fill} color={color} size={28} subSize={20} />
            {i < 3 ? <Arrow x1={480 + i * 412} x2={562 + i * 412} y={724} /> : null}
          </Node>
        ))}
        <Line points={[[1551, 788], [1551, 822], [315, 822], [315, 792]]} stroke={C.cyan} lineWidth={4} lineDash={[10, 10]} radius={12} />
        <Line points={[[301, 806], [315, 790], [329, 806]]} stroke={C.cyan} lineWidth={4} lineCap="round" lineJoin="round" />
        <Note x={150} y={846} text="Plus my own pass: a Firefox extension to note UAT feedback page by page." size={22} />
      </Node>
      <Node ref={stop}>
        <Pill y={920} text="Stop at 4.5 / 5. An LLM reviewer always finds something." />
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['goldfish', [roles[0]()]],
    ['elephant', [roles[1]()]],
    ['blind', [roles[2]()]],
    ['pair', [roles[3]()]],
    ['loop', [flow()]],
    ['stop', [stop()]],
  ]);
});
