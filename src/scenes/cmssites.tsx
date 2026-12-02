import {Line, Node, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, Header, T, loadBrandFonts} from './brand';
import {Arrow, Box, K, Label, Pill, Tile, reveal, stdDashes} from './cmskit';

const HOSTS = ['main.example.com', 'blog.example.com', 'example.com/admin'];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const hosts = createRef<Node>();
  const binary = createRef<Node>();
  const store = createRef<Node>();
  const why = createRef<Node>();
  const wire = {stroke: C.cyan, lineWidth: 6, lineCap: 'round' as const, lineJoin: 'round' as const, radius: 20};

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="Channels" title="One App, Many Sites" subtitle="Every site shares one binary and one database." />
      <Node ref={hosts}>
        {HOSTS.map((host, i) => (
          <Tile x={150} y={400 + i * 150} w={440} h={110} text={host} fill={i === 2 ? C.cyan : K.code} color={i === 2 ? C.ink : C.white} size={28} />
        ))}
      </Node>
      <Node ref={binary}>
        <Line points={[[594, 455], [680, 455], [680, 605], [742, 605]]} {...wire} />
        <Line points={[[594, 605], [742, 605]]} {...wire} />
        <Line points={[[594, 755], [680, 755], [680, 605], [742, 605]]} {...wire} />
        <Line points={[[724, 591], [742, 605], [724, 619]]} stroke={C.cyan} lineWidth={6} lineCap="round" lineJoin="round" />
        <Box x={770} y={400} w={520} h={410} />
        <Label x={810} y={426} text="One binary" />
        <Tile x={810} y={480} w={440} h={90} text="gweb app" fill={K.blue} />
        <Tile x={810} y={586} w={440} h={90} text="+ cms package" fill={C.cyan} color={C.ink} />
        <T text="picks the site by Host" x={1030} y={715} size={24} weight={600} color={K.light} lineHeight={30} center />
      </Node>
      <Node ref={store}>
        <Arrow x1={1290} x2={1380} y={605} />
        <Box x={1380} y={400} w={390} h={410} />
        <Label x={1420} y={426} text="One store" />
        <Tile x={1420} y={480} w={310} h={140} text={'SQLite\nfile'} fill={K.code} size={32} />
        <Tile x={1420} y={640} w={310} h={140} text={'media\ndisk or S3'} fill={K.code} size={28} />
      </Node>
      <Node ref={why}>
        <Pill y={860} text="Pages, media and reusable items can be shared between sites." />
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['hosts', [hosts()]],
    ['binary', [binary()]],
    ['store', [store()]],
    ['why', [why()]],
  ]);
});
