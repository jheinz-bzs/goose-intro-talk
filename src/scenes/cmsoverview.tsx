import {Node, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, Header, T, loadBrandFonts} from './brand';
import {CodeBlock, SYN} from './gwebkit';
import {Arrow, Box, K, Label, Pill, Tile, reveal, stdDashes} from './cmskit';

const FILES: [string, string][] = [
  ['views/types/BlogPost.goose', 'a page type'],
  ['views/widgets/Cta.goose', 'a widget in the page builder'],
  ['views/layouts/Main.goose', 'a layout'],
  ['views/settings/Site.goose', 'site settings'],
];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const [model, build, get, why, files] = [0, 0, 0, 0, 0].map(() => createRef<Node>());

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="The CMS" title="Meet goose-cms" subtitle="Model content in code. Editors get a real admin." />
      <Node ref={model}>
        <Box x={150} y={364} w={480} h={270} />
        <Label x={190} y={390} text="You model" />
        <Tile x={190} y={436} w={400} h={72} text="fields · Goose" fill={K.code} />
        <Tile x={190} y={522} w={400} h={72} text="markup · HTML" fill={K.code} />
      </Node>
      <Node ref={build}>
        <Arrow x1={630} x2={720} y={499} />
        <Box x={720} y={364} w={480} h={270} />
        <Label x={760} y={390} text="The CMS builds" />
        <Tile x={760} y={436} w={400} h={46} text="forms" fill={K.blue} size={24} r={12} />
        <Tile x={760} y={492} w={400} h={46} text="page builder" fill={K.blue} size={24} r={12} />
        <Tile x={760} y={548} w={400} h={46} text="pickers" fill={K.blue} size={24} r={12} />
      </Node>
      <Node ref={get}>
        <Arrow x1={1200} x2={1290} y={499} />
        <Box x={1290} y={364} w={480} h={270} />
        <Label x={1330} y={390} text="Editors get" />
        <Tile x={1330} y={436} w={400} h={126} text={'an admin at\n/admin'} fill={C.cyan} color={C.ink} size={34} />
      </Node>
      <Node ref={why}>
        <Pill y={654} text="Still one native binary. The CMS is a gweb package." />
      </Node>
      <Node ref={files}>
        <Box x={150} y={744} w={1620} h={240} />
        <T text="views/ files → what editors see" x={190} y={762} size={24} weight={600} color={K.light} lineHeight={36} />
        <CodeBlock
          x={190} y={808} width={1540} height={150} size={22} lineHeight={32} padX={26} padY={11}
          lines={FILES.map(([path, what]) => [[path.padEnd(30, ' '), SYN.plain], ['→  ', SYN.kw], [what, SYN.str]])}
        />
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['model', [model()]],
    ['build', [build()]],
    ['get', [get()]],
    ['why', [why()]],
    ['files', [files()]],
  ]);
});
