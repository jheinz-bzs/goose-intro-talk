import {Node, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, Header, loadBrandFonts} from './brand';
import {Pill, PointCard, reveal, stdDashes} from './cmskit';

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const [wasm, farcry, more, now, design] = [0, 0, 0, 0, 0].map(() => createRef<Node>());

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="Who Made It" title="Wouter van Oortmerssen" subtitle="He helped build WebAssembly and Far Cry's engine. Goose is his latest language." />
      <Node ref={wasm}>
        <PointCard x={150} y={364} w={375} h={420} eyebrow="WebAssembly" title={'Helped build\nWebAssembly'} bullets={["On Google's\nWebAssembly team", 'Led the 64-bit\nmemory proposal', 'Now part of\nWasm 3.0']} />
      </Node>
      <Node ref={farcry}>
        <PointCard x={565} y={364} w={375} h={420} eyebrow="Far Cry" title={'The original\nCryEngine'} bullets={['Core engine and\nmultiplayer', 'Wrote its\nscripting language']} />
      </Node>
      <Node ref={more}>
        <PointCard x={980} y={364} w={375} h={420} eyebrow="Also worked with" title={'Maxis, Gearbox,\nGoogle'} bullets={['SimCity at Maxis', 'Borderlands 2\nat Gearbox', 'Created FlatBuffers\nat Google']} />
      </Node>
      <Node ref={now}>
        <PointCard x={1395} y={364} w={375} h={420} eyebrow="Now" title="VoxRay Games" bullets={['Runs his own\ngame studio', 'Designed Goose\nyears ago, never\nhad time to build it']} />
      </Node>
      <Node ref={design}>
        <Pill y={830} text="His language design. Claude Fable wrote the compiler." />
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['wasm', [wasm()]],
    ['farcry', [farcry()]],
    ['more', [more()]],
    ['now', [now()]],
    ['design', [design()]],
  ]);
});
