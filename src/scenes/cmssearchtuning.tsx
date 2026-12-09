import {Node, Txt, makeScene2D} from '@canvas-commons/2d';
import {createRef, createRefArray} from '@canvas-commons/core';
import {C, HEAD, Header, T, loadBrandFonts} from './brand';
import {Bar, Box, K, Pill, reveal, stdDashes} from './cmskit';

// [title, caption, before label, before value, after label, after value, gain]
const TILES: [string, string, string, number, string, number, string][] = [
  ['Faster word lookup', 'searches/s, small index', '764k', 764, '1.09M', 1094, '1.4x'],
  ['Smaller index', 'index size, 100k pages', '159 MB', 159, '127 MB', 127, '-20%'],
  ['Rarest word first', 'chunks read, rare + common word', '782', 782, '6', 6, '130x'],
  ['Faster "starts with"', 'e.g. goo…, 100k pages', '6.0 ms', 6.0, '1.7 ms', 1.7, '3.5x'],
  ['Faster on Apple chips', 'per chunk, slowest case', '45 ns', 45, '15 ns', 15, '3x'],
  ['Newest-first sorting', 'newest first, 100k pages', '1,013 µs', 1013, '8 µs', 8, '127x'],
];

export default makeScene2D(function* (view) {
  view.fill(C.bg);
  yield loadBrandFonts();
  const stage = createRef<Node>();
  const head = createRefArray<Node>();
  const tiles = TILES.map(() => createRef<Node>());
  const why = createRef<Node>();

  view.add(
    <Node ref={stage} x={-960} y={-540}>
      <Header items={head} kind="compact" eyebrow="Optimizing Search" title="Keep What Pays" subtitle="Before and after, each trick measured on its own." />
      {TILES.map(([title, caption, beforeLabel, before, afterLabel, after, gain], i) => {
        const x = 150 + (i % 3) * 553;
        const y = 364 + Math.floor(i / 3) * 290;
        const top = Math.max(before, after);
        return (
          <Node ref={tiles[i]}>
            <Box x={x} y={y} w={514} h={260} />
            <T text={title} x={x + 36} y={y + 30} size={24} weight={700} lineHeight={30} />
            <T text={caption} x={x + 36} y={y + 66} size={18} weight={500} color={K.dim} lineHeight={22} />
            <Txt text={gain} x={x + 478} y={y + 24} anchor={[1, -1]} fontFamily={HEAD} fontSize={36} fontWeight={800} fill={C.cyan} lineHeight={44} />
            {[[beforeLabel, before, K.next, K.light], [afterLabel, after, C.cyan, C.cyan]].map(([label, value, fill, color], j) => {
              const w = Math.max(6, Math.round((280 * (value as number)) / top));
              return (
                <Node>
                  <Bar x={x + 36} y={y + 128 + j * 58} w={w} h={32} fill={fill as string} />
                  <T text={label as string} x={x + 36 + w + 12} y={y + 129 + j * 58} size={22} weight={600} color={color as string} lineHeight={30} />
                </Node>
              );
            })}
          </Node>
        );
      })}
      <Node ref={why}>
        <Pill y={954} text="No asking the system for memory mid-search. It all lives on Goose's stack." />
      </Node>
    </Node>,
  );
  yield* reveal(stage(), stdDashes(stage()), head, [
    ['lookup', [tiles[0]()]],
    ['packing', [tiles[1]()]],
    ['skipping', [tiles[2]()]],
    ['prefix', [tiles[3]()]],
    ['neon', [tiles[4]()]],
    ['dates', [tiles[5]()]],
    ['stack', [why()]],
  ]);
});
