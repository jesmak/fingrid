/** The map of Finland with an arrow for each cross-border flow, as SVG in pixels. The flows' labels are the card's. */
import { nothing, svg } from "lit";
import type { SVGTemplateResult } from "lit";

import { ALAND, ALAND_ISLAND, arrowWidth } from "./fingrid";
import type { Border } from "./fingrid";
import { FINLAND } from "./finland";
import { MAP } from "./size";

/** Longitude is shrunk by the cosine of Finland's middle latitude. */
const LON_SCALE = 10.35;
const LAT_SCALE = 23;
const WEST = 13.466;
const NORTH = 71.446;
const project = ([lon, lat]: [number, number]): [number, number] => [round((lon - WEST) * LON_SCALE), round((NORTH - lat) * LAT_SCALE)];
const round = (n: number) => Math.round(n * 10) / 10;
const outline = (points: [number, number][]) => points.map((point) => project(point).join(",")).join(" ");

const MAINLAND = outline(FINLAND);
const ISLAND = outline(ALAND_ISLAND);

export interface Flow {
    border: Border;
    /** In MW, undefined while there is no reading. */
    reading: number | undefined;
}

export type Direction = "export" | "import" | "still";

/** Which way a flow goes, still when it rounds to nothing or has no reading. */
export function direction(reading: number | undefined): Direction {
    const whole = Math.round(reading ?? 0);
    return whole > 0 ? "export" : whole < 0 ? "import" : "still";
}

export function drawMap(flows: Flow[]): SVGTemplateResult {
    return svg`<svg width=${MAP.width} height=${MAP.height} aria-hidden="true">
        <polygon class="land" points=${MAINLAND}></polygon>
        ${flows.some(({ border }) => border === ALAND) ? svg`<polygon class="land" points=${ISLAND}></polygon>` : nothing}
        ${flows.map(arrow)}
    </svg>`;
}

/** A line with a head at its end, or the line alone for a flow that is still. */
function arrow({ border, reading }: Flow): SVGTemplateResult {
    const way = direction(reading);
    const ends = [project(border.from), project(border.to)];
    const [[x1, y1], [x2, y2]] = way === "import" ? ends.reverse() : ends;
    const width = arrowWidth(reading ?? 0);
    if (way === "still") {
        return svg`<line class="still" x1=${x1} y1=${y1} x2=${x2} y2=${y2} stroke-width=${width}></line>`;
    }
    const length = Math.hypot(x2 - x1, y2 - y1);
    const [ux, uy] = [(x2 - x1) / length, (y2 - y1) / length];
    const head = 1.5 * width + 2;
    const half = 0.75 * width + 2.5;
    const [bx, by] = [x2 - ux * head, y2 - uy * head];
    const corner = (side: number) => `${round(bx - side * uy * half)},${round(by + side * ux * half)}`;
    return svg`<g class=${way}>
        <line x1=${x1} y1=${y1} x2=${round(bx)} y2=${round(by)} stroke-width=${width}></line>
        <path d="M${x2},${y2}L${corner(1)}L${corner(-1)}z"></path>
    </g>`;
}
