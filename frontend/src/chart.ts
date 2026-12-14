/**
 * The forecasts' chart. Its curves are stretched over the plot, whatever its size, so it is never measured, and all that
 * has a place along it is placed by a percentage of its width.
 */
import { html, svg } from "lit";
import type { TemplateResult } from "lit";

import { chartTop, polyline } from "./fingrid";
import type { Point } from "./fingrid";

export interface Series {
    key: string;
    color: string;
    points: Point[];
}

export interface Chart {
    series: Series[];
    /** The times any of the series has a value for, the oldest first. */
    times: number[];
    /** The midnights, by their share of the way across, 0 to 1. */
    days: { at: number; x: number }[];
    top: number;
}

/** The curves' own units, stretched over the plot. */
const WIDTH = 300;
const HEIGHT = 100;

/** A forecast's quarter of an hour. The one under way is still drawn. */
const QUARTER = 900_000;

/** The chart from `now` on, or nothing when no series reaches that far. */
export function chartOf(series: Series[], now: number, midnights: (start: number, end: number) => number[]): Chart | undefined {
    const ahead = series.map((one) => ({ ...one, points: one.points.filter((point) => point.start + QUARTER > now) }));
    const times = [...new Set(ahead.flatMap((one) => one.points.map((point) => point.start)))].sort((a, b) => a - b);
    if (times.length < 2) {
        return undefined;
    }
    const days = midnights(times[0], times[times.length - 1]).map((at) => ({ at, x: share(times, at) }));
    return { series: ahead, times, days, top: chartTop(ahead.map((one) => one.points)) };
}

/** How far across the chart a time is, 0 to 1. */
export function share(times: number[], at: number): number {
    const [start, end] = [times[0], times[times.length - 1]];
    return (at - start) / (end - start);
}

/** The time with values nearest to a share of the way across. */
export function timeAt({ times }: Chart, x: number): number {
    const [start, end] = [times[0], times[times.length - 1]];
    const at = start + Math.min(Math.max(x, 0), 1) * (end - start);
    return times.reduce((best, time) => (Math.abs(time - at) < Math.abs(best - at) ? time : best));
}

export function curves({ series, times, days, top }: Chart): TemplateResult {
    const [start, end] = [times[0], times[times.length - 1]];
    return html`<svg viewBox="0 0 ${WIDTH} ${HEIGHT}" preserveAspectRatio="none" aria-hidden="true">
        ${svg`<line class="grid" x1="0" x2=${WIDTH} y1=${HEIGHT / 2} y2=${HEIGHT / 2}></line>
            ${days.map(({ x }) => svg`<line class="grid" x1=${x * WIDTH} x2=${x * WIDTH} y1="0" y2=${HEIGHT}></line>`)}
            ${series.map(
                ({ points, color }) =>
                    svg`<polyline class="series" style="stroke: ${color}" points=${polyline(points, start, end, top, WIDTH, HEIGHT)}></polyline>`,
            )}`}
    </svg>`;
}
