import {Circle, Line, Node, Rect, Txt} from '@canvas-commons/2d';
import {ReferenceArray, beginSlide} from '@canvas-commons/core';
import {C, HEAD, MONO, T, addDashes, enter, hide, leave, rise} from './brand';
import {DASH_ROWS} from './gwebkit';

/** Colours the CMS boards use beyond brand.C. */
export const K = {deep: '#152B57', code: '#163470', blue: '#3F64C8', next: '#8FA9E8', dim: '#A9BEDF', light: '#DCE8F5'};

/** The standard top-right dash stream of every content slide. */
export function stdDashes(stage: Node) {
  return addDashes(stage, [{side: 'right', edge: 1950, top: 96, height: 14, gap: 10, rowGap: 12, firstDelayMs: 0, rows: DASH_ROWS}]);
}

/** Header in, then each step's nodes rise on their own slide; the stage fades out at the end. */
export function* reveal(stage: Node, dashes: ReturnType<typeof addDashes>, head: ReferenceArray<Node>, steps: [string, Node[]][]) {
  hide([...head, ...steps.flatMap(([, nodes]) => nodes)]);
  yield* enter(dashes, [...head]);
  yield* beginSlide('intro');
  for (const [id, nodes] of steps) {
    yield* rise(nodes);
    yield* beginSlide(id);
  }
  yield* leave(stage);
}

export function Box(props: {x: number; y: number; w: number; h: number; fill?: string; r?: number; stroke?: string; lineWidth?: number; dash?: number[]}) {
  return (
    <Rect
      x={props.x} y={props.y} width={props.w} height={props.h} anchor={[-1, -1]} radius={props.r ?? 20}
      fill={props.fill ?? (props.stroke ? null : C.panel)} stroke={props.stroke} lineWidth={props.lineWidth ?? 0} lineDash={props.dash ?? []}
    />
  );
}

/** A card's uppercase cyan label. */
export function Label(props: {x: number; y: number; text: string; size?: number; color?: string}) {
  const size = props.size ?? 24;
  return <T text={props.text.toUpperCase()} x={props.x} y={props.y} size={size} weight={600} color={props.color ?? C.cyan} lineHeight={size * 1.22} letterSpacing={size * 0.12} />;
}

/** A filled box with one centred line, or a line and a smaller line under it. */
export function Tile(props: {x: number; y: number; w: number; h: number; text: string; sub?: string; fill: string; color?: string; size?: number; subSize?: number; r?: number}) {
  const {x, y, w, h, size = 30, subSize = 22} = props;
  const color = props.color ?? C.white;
  const lines = props.text.split('\n');
  const lh = size * 1.25;
  const subH = props.sub ? subSize * 1.25 : 0;
  const top = y + h / 2 - (lines.length * lh + subH) / 2;
  return (
    <Node>
      <Rect x={x} y={y} width={w} height={h} radius={props.r ?? 16} fill={props.fill} anchor={[-1, -1]} />
      {lines.map((line, i) => (
        <T text={line} x={x + w / 2} y={top + lh * i + lh / 2} size={size} weight={600} color={color} lineHeight={lh} center />
      ))}
      {props.sub ? <T text={props.sub} x={x + w / 2} y={top + lines.length * lh + subH / 2} size={subSize} weight={500} color={color} lineHeight={subH} center /> : null}
    </Node>
  );
}

export function Arrow(props: {x1: number; x2: number; y: number}) {
  const {x1, x2, y} = props;
  return (
    <Node>
      <Line points={[[x1 + 4, y], [x2 - 6, y]]} stroke={C.cyan} lineWidth={6} lineCap="round" />
      <Line points={[[x2 - 24, y - 14], [x2 - 6, y], [x2 - 24, y + 14]]} stroke={C.cyan} lineWidth={6} lineCap="round" lineJoin="round" />
    </Node>
  );
}

/** The full-width closing pill. */
export function Pill(props: {y: number; text: string}) {
  return (
    <Node>
      <Rect x={150} y={props.y} width={1620} height={64} radius={32} fill={C.panel} anchor={[-1, -1]} />
      <T text={props.text} x={960} y={props.y + 32} size={30} weight={600} lineHeight={36} center />
    </Node>
  );
}

export function Note(props: {x: number; y: number; text: string; size?: number; color?: string; weight?: number}) {
  const size = props.size ?? 22;
  return <T text={props.text} x={props.x} y={props.y} size={size} weight={props.weight ?? 400} color={props.color ?? K.dim} lineHeight={size * 1.35} />;
}

/** A horizontal bar. */
export function Bar(props: {x: number; y: number; w: number; h?: number; fill: string; ref?: any}) {
  return <Rect ref={props.ref} x={props.x} y={props.y} width={props.w} height={props.h ?? 36} radius={10} fill={props.fill} anchor={[-1, -1]} />;
}

/** A card with an eyebrow, a bold title and bullets; `\n` breaks title and bullet lines. */
export function PointCard(props: {x: number; y: number; w: number; h: number; eyebrow: string; title: string; bullets: string[]}) {
  const {x, y} = props;
  const titleLines = props.title.split('\n').length;
  let by = y + 36 + 27 + 14 + titleLines * 44 + 20;
  const bullets = props.bullets.map(text => {
    const top = by;
    by += text.split('\n').length * 32.4 + 10;
    return {text, top};
  });
  return (
    <Node>
      <Box x={x} y={y} w={props.w} h={props.h} />
      <Label x={x + 40} y={y + 36} text={props.eyebrow} size={22} />
      <T text={props.title} x={x + 40} y={y + 77} size={38} weight={800} font={HEAD} lineHeight={44} />
      {bullets.map(({text, top}) => (
        <Node>
          <Circle x={x + 50} y={top + 16} size={8} fill={K.light} />
          <T text={text} x={x + 66} y={top} size={24} weight={500} color={K.light} lineHeight={32.4} />
        </Node>
      ))}
    </Node>
  );
}

/** A big stat with its unit and a line under it, on a 580 x 280 card. */
export function Stat(props: {x: number; y: number; title: string; big: string; unit: string; rest: string; lead?: string}) {
  const {x, y} = props;
  return (
    <Node>
      <Box x={x} y={y} w={580} h={280} />
      <Label x={x + 40} y={y + 28} text={props.title} />
      <Txt x={x + 40} y={y + 90} anchor={[-1, -1]} fontFamily={HEAD} fontSize={76} fontWeight={800} fill={C.cyan} text={props.big} lineHeight={76} />
      <Txt x={x + 40 + bigWidth(props.big) + 14} y={y + 90 + 76 - 8} anchor={[-1, 1]} fontFamily="Montserrat" fontSize={30} fontWeight={600} fill={C.cyan} text={props.unit} />
      {props.lead ? <T text={props.lead} x={x + 40} y={y + 184} size={26} weight={700} color={C.cyan} lineHeight={32} /> : null}
      <T text={props.rest} x={x + 40} y={props.lead ? y + 224 : y + 196} size={24} weight={500} color={K.light} lineHeight={30} />
    </Node>
  );
}

function bigWidth(text: string) {
  const context = document.createElement('canvas').getContext('2d')!;
  context.font = `800 76px Poppins`;
  return context.measureText(text).width;
}

/** Mono text, for file names and package names. */
export function Mono(props: {x: number; y: number; text: string; size?: number; color?: string}) {
  const size = props.size ?? 24;
  return <Txt text={props.text} x={props.x} y={props.y} anchor={[-1, -1]} fontFamily={MONO} fontSize={size} fill={props.color ?? C.mint} lineHeight={size * 1.3} letterSpacing={0.01} />;
}
