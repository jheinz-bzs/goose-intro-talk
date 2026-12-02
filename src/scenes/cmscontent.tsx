import {Line, Node, Rect, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, Header, T, loadBrandFonts} from './brand';
import {CodeBlock, SYN, Token} from './gwebkit';
import {Arrow, Box, K, Label, Pill, reveal, stdDashes} from './cmskit';

const k = (t: string): Token => [t, SYN.kw];
const s = (t: string): Token => [t, SYN.str];
const f = (t: string): Token => [t, SYN.fn];
const p = (t: string): Token => [t, SYN.plain];

const GOOSE: Token[][] = [
  [k('let'), p(' LABEL = '), s('"Call to action"'), p(';')],
  [k('let'), p(' ICON  = '), s('"external-link"'), p(';')],
  [],
  [k('root struct'), p(' Props {')],
  [p('  heading: '), f('gweb::Text'), p(' = '), s('""'), p(',')],
  [p('  text:    '), f('gweb::LongText'), p(' = '), s('""'), p(',')],
  [p('  label:   '), f('gweb::Text'), p(' = '), s('""'), p(',')],
  [p('  link:    '), f('cms::ItemRef')],
  [p('}')],
];
const HTML: Token[][] = [
  [k('<section'), p(' class='), s('"cta"'), k('>'), k('<h2>'), p('{props.heading}'), k('</h2>')],
  [p('  '), k('<p>'), p('{props.text}'), k('</p>'), p(' @cms::link_text(...)'), k('</section>')],
];
// [label, value, input height]
const FIELDS: [string, string, number][] = [
  ['Heading', 'Ready to start?', 40],
  ['Text', 'Book a free call.', 64],
  ['Button text', "Let's talk", 40],
  ['Where it goes', 'Contact page', 40],
];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const code = createRef<Node>();
  const form = createRef<Node>();
  const why = createRef<Node>();

  let fy = 505;
  const fields = FIELDS.map(([label, value, h]) => {
    const top = fy;
    fy += 22 + 6 + h + 16;
    return {label, value, h, top};
  });

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="Content Model" title="Content Is Code" subtitle="Fields in Goose. Markup in HTML. The admin builds the form." />
      <Node ref={code}>
        <Box x={150} y={364} w={1010} h={560} />
        <T text="views/widgets/Cta.goose" x={190} y={384} size={24} weight={600} color={K.light} lineHeight={36} />
        <CodeBlock x={190} y={428} width={930} height={316} size={22} lineHeight={32} padX={26} padY={14} lines={GOOSE} />
        <T text="views/widgets/Cta.html" x={190} y={756} size={24} weight={600} color={K.light} lineHeight={36} />
        <CodeBlock x={190} y={800} width={930} height={92} size={22} lineHeight={32} padX={26} padY={14} lines={HTML} />
      </Node>
      <Node ref={form}>
        <Arrow x1={1170} x2={1250} y={644} />
        <Box x={1260} y={364} w={510} h={560} />
        <Label x={1300} y={390} text="Editors see" />
        <Box x={1300} y={440} w={430} h={444} r={14} fill={K.deep} />
        <Rect x={1322} y={464} width={20} height={20} radius={4} stroke={C.cyan} lineWidth={2} anchor={[-1, -1]} />
        <Line points={[[1334, 472], [1346, 460]]} stroke={C.cyan} lineWidth={2} lineCap="round" />
        <T text="Call to action" x={1352} y={461} size={22} weight={700} lineHeight={27} />
        {fields.map(field => (
          <Node>
            <T text={field.label} x={1322} y={field.top} size={18} weight={600} color={K.light} lineHeight={22} />
            <Rect x={1322} y={field.top + 28} width={386} height={field.h} radius={8} fill={C.panel} anchor={[-1, -1]} />
            <T text={field.value} x={1336} y={field.top + 28 + (field.h === 40 ? 9 : 10)} size={18} weight={500} lineHeight={22} />
          </Node>
        ))}
        <T text="pick ›" x={1650} y={fields[3].top + 37} size={18} weight={500} color={C.cyan} lineHeight={22} />
      </Node>
      <Node ref={why}>
        <Pill y={950} text="Typed fields: a typo in a template is a compile error, not a blank page." />
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['code', [code()]],
    ['form', [form()]],
    ['why', [why()]],
  ]);
});
