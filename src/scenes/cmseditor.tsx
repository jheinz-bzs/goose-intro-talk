import {Circle, Node, Rect, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, HEAD, Header, T, loadBrandFonts} from './brand';
import {Box, K, Label, reveal, stdDashes} from './cmskit';

const TREE: [string, number][] = [['Home', 0], ['About', 1], ['Blog', 1], ['Hello, goose', 2], ['Release notes', 2], ['Contact', 1]];
const SIDEBAR: [string, string][] = [['Heading', 'Ready to start?'], ['Button text', "Let's talk"], ['Where it goes', 'Contact page']];
const CHIPS = ['Drafts shared live', 'Publish + history', 'Media library', 'Search', 'Backups'];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const page = createRef<Node>();
  const tree = createRef<Node>();
  const side = createRef<Node>();
  const chips = createRef<Node>();
  const context = document.createElement('canvas').getContext('2d')!;
  context.font = '600 24px Montserrat';
  const chipWidths = CHIPS.map(chip => context.measureText(chip).width + 64);
  const chipGap = (1620 - chipWidths.reduce((a, b) => a + b, 0)) / (CHIPS.length - 1);

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="For Editors" title="Built for Editors" subtitle="Edit the real page. Publish when it's ready." />
      <Node ref={page}>
        <Box x={150} y={364} w={1620} h={540} />
        {[C.red, K.next, C.cyan].map((fill, i) => <Circle x={187 + i * 28} y={396} size={14} fill={fill} />)}
        <T text="Home · Draft" x={274} y={382} size={22} weight={600} color={K.light} lineHeight={28} />
        <Circle x={1293} y={396} size={34} fill={C.pink} />
        <T text="A" x={1293} y={396} size={18} weight={700} color={C.ink} lineHeight={22} center />
        <Circle x={1335} y={396} size={34} fill={C.mint} />
        <T text="J" x={1335} y={396} size={18} weight={700} color={C.ink} lineHeight={22} center />
        <T text="2 editors here" x={1360} y={384} size={20} color={K.light} lineHeight={24} />
        <Rect x={1506} y={376} width={112} height={40} radius={10} fill={K.code} anchor={[-1, -1]} />
        <T text="Preview" x={1562} y={396} size={20} weight={600} lineHeight={24} center />
        <Rect x={1632} y={376} width={108} height={40} radius={10} fill={C.cyan} anchor={[-1, -1]} />
        <T text="Publish" x={1686} y={396} size={20} weight={700} color={C.ink} lineHeight={24} center />
        <Box x={500} y={440} w={820} h={434} r={14} fill={K.light} />
        <Rect x={520} y={460} width={780} height={150} radius={10} fill={K.blue} anchor={[-1, -1]} />
        <T text="Hero" x={550} y={514} size={34} weight={800} font={HEAD} lineHeight={42} />
        {[0, 1, 2].map(i => <Rect x={520 + i * 264} y={624} width={252} height={90} radius={10} fill={K.next} anchor={[-1, -1]} />)}
        <Rect x={520} y={728} width={780} height={110} radius={10} fill={C.white} stroke={C.cyan} lineWidth={4} anchor={[-1, -1]} />
        <T text="Ready to start?" x={550} y={767} size={26} weight={700} color={C.ink} lineHeight={32} />
        <Rect x={1145} y={761} width={125} height={44} radius={10} fill={C.bg} anchor={[-1, -1]} />
        <T text="Let's talk" x={1207} y={783} size={20} weight={600} lineHeight={24} center />
      </Node>
      <Node ref={tree}>
        <Box x={180} y={440} w={300} h={434} r={14} fill={K.deep} />
        <Label x={196} y={456} text="Main site" size={16} />
        {TREE.map(([name, level], i) => (
          <Node>
            {i === 0 ? <Rect x={196} y={488} width={268} height={40} radius={8} fill={K.blue} anchor={[-1, -1]} /> : null}
            <T text={name} x={210 + 22 * level} y={488 + i * 44 + 8} size={20} weight={i === 0 ? 600 : 500} color={i === 0 ? C.white : K.light} lineHeight={24} />
          </Node>
        ))}
      </Node>
      <Node ref={side}>
        <Box x={1340} y={440} w={400} h={434} r={14} fill={K.deep} />
        <T text="Call to action" x={1360} y={460} size={22} weight={700} lineHeight={27} />
        {SIDEBAR.map(([label, value], i) => (
          <Node>
            <T text={label} x={1360} y={501 + i * 82} size={18} weight={600} color={K.light} lineHeight={22} />
            <Rect x={1360} y={529 + i * 82} width={360} height={40} radius={8} fill={C.panel} anchor={[-1, -1]} />
            <T text={value} x={1374} y={538 + i * 82} size={18} weight={500} lineHeight={22} />
          </Node>
        ))}
      </Node>
      <Node ref={chips}>
        {CHIPS.map((chip, i) => {
          const width = chipWidths[i];
          const x = 150 + chipWidths.slice(0, i).reduce((sum, w) => sum + w + chipGap, 0);
          return (
            <Node>
              <Rect x={x} y={934} width={width} height={56} radius={28} fill={C.panel} anchor={[-1, -1]} />
              <T text={chip} x={x + width / 2} y={962} size={24} weight={600} color={K.light} lineHeight={30} center />
            </Node>
          );
        })}
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['page', [page()]],
    ['tree', [tree()]],
    ['sidebar', [side()]],
    ['features', [chips()]],
  ]);
});
