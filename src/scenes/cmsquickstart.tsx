import {Node, Txt, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, HEAD, Header, T, loadBrandFonts} from './brand';
import {CodeBlock, SYN, Token} from './gwebkit';
import {Box, K, Label, Pill, Tile, reveal, stdDashes} from './cmskit';

const cmd = (command: string, comment?: string): Token[] => [
  ['$ ', SYN.dim],
  [command, SYN.plain],
  ...(comment ? [[`  # ${comment}`, SYN.dim] as Token] : []),
];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const term = createRef<Node>();
  const ship = createRef<Node>();
  const docs = createRef<Node>();

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="Try It" title="Zero to Site" subtitle="A few commands. One binary to deploy." />
      <Node ref={term}>
        <Box x={150} y={364} w={1080} h={520} />
        <Label x={190} y={392} text="terminal" />
        <CodeBlock
          x={190} y={440} width={1000} height={400} size={26} lineHeight={56} padX={32} padY={40}
          lines={[cmd('cms new mysite', 'a starter site'), cmd('cd mysite'), cmd('cms seed', 'home + /about'), cmd('cms user add you@example.com --admin'), cmd('gweb dev', 'site + /admin, live')]}
        />
      </Node>
      <Node ref={ship}>
        <Box x={1270} y={364} w={500} h={520} />
        <Label x={1310} y={392} text="Ship it" />
        <Tile x={1310} y={440} w={420} h={150} text={'one binary\n+ one SQLite file'} fill={C.cyan} color={C.ink} size={30} />
        <Txt text="21" x={1310} y={630} anchor={[-1, -1]} fontFamily={HEAD} fontSize={76} fontWeight={800} fill={C.cyan} lineHeight={76} />
        <T text="MB project" x={1400} y={668} size={30} weight={600} color={C.cyan} lineHeight={36} />
        <T text={'Others: 123 MB\nto 1.37 GB'} x={1310} y={736} size={24} weight={500} color={K.light} lineHeight={32} />
      </Node>
      <Node ref={docs}>
        <Pill y={920} text="Docker image and production checklist are in the docs." />
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['commands', [term()]],
    ['ship', [ship()]],
    ['docs', [docs()]],
  ]);
});
