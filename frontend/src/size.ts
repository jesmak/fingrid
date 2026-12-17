/**
 * The card's height, from its configuration alone, never from its width or its data. It is whole rows of a sections view
 * unless `height` sets it in pixels. The parts that grow take what the rows leave over: the chart, or without it the
 * totals, the map and the list of flows.
 */
import { BORDERS } from "./fingrid";
import { CHART_ROWS, iconOf, shows } from "./types";
import type { FingridCardConfig, Part } from "./types";

type Config = Partial<FingridCardConfig>;

/** A sections view's row and the gap between two, in pixels. */
const ROW = 56;
const ROW_GAP = 8;

/**
 * The parts' heights in pixels, as the styles have them. The sides are the padding of a wide card and its border, so a
 * narrow card has 8 px more to give to its parts and its rows are the same.
 */
const SIDES = 34;
const HEADER = 32;
const TOTALS = 62;
export const MAP = { width: 190, height: 296 };
export const BORDER_ROW = 30;
const MIX = 80;
const DETAILS = 48;
const GAP = 12;
const WIDEST_GAP = 24;

/** Whether the card has a header: not without a title, an icon and the status, which are all it holds. */
export function hasHeader(config: Config): boolean {
    return config.title?.trim() !== "" || iconOf(config) !== "" || shows(config, "show_status");
}

function partHeights(config: Config, header: boolean): number[] {
    const part = (name: Part, height: number) => (shows(config, name) ? [height] : []);
    return [
        ...(header ? [HEADER] : []),
        // The totals are beside the map when both show.
        ...(shows(config, "show_map") ? [MAP.height] : part("show_totals", TOTALS)),
        ...part("show_borders", BORDER_ROW * (BORDERS.length + (shows(config, "show_aland") ? 1 : 0))),
        ...part("show_mix", MIX),
        ...part("show_forecast", (config.chart_rows ?? CHART_ROWS.preferred) * (ROW + ROW_GAP)),
        ...part("show_details", DETAILS),
    ];
}

/** The least height the card's parts take. */
export function leastHeight(config: Config, header = hasHeader(config)): number {
    const parts = partHeights(config, header);
    return SIDES + parts.reduce((sum, height) => sum + height, 0) + GAP * Math.max(0, parts.length - 1);
}

/** The card's rows in a sections view. */
export function rowsOf(config: Config, header = hasHeader(config)): number {
    if (config.layout === "line") {
        return 1;
    }
    return Math.ceil((Math.max(config.height ?? 0, leastHeight(config, header)) + ROW_GAP) / (ROW + ROW_GAP));
}

/** The height of that many rows in pixels, the gaps between them included. */
function heightOf(rows: number): number {
    return rows * (ROW + ROW_GAP) - ROW_GAP;
}

/** The card's height in pixels: its rows', or outside a sections view its own `height` where that is enough. */
export function heightPx(config: Config, inSections: boolean, header = hasHeader(config)): number {
    return config.height && !inSections && config.layout !== "line"
        ? Math.max(config.height, leastHeight(config, header))
        : heightOf(rowsOf(config, header));
}

/** The gap between the parts, wider when none of them can grow into what the rows leave over. */
export function gapOf(config: Config, height: number, header = hasHeader(config)): number {
    const gaps = partHeights(config, header).length - 1;
    const grows = (["show_totals", "show_map", "show_borders", "show_forecast"] as const).some((part) => shows(config, part));
    return grows || gaps < 1 ? GAP : Math.min(WIDEST_GAP, GAP + Math.floor((height - leastHeight(config, header)) / gaps));
}

export function validChartRows(rows: unknown): boolean {
    return (
        rows === undefined ||
        rows === null ||
        (Number.isInteger(rows) && Number(rows) >= CHART_ROWS.least && Number(rows) <= CHART_ROWS.most)
    );
}

export function validHeight(height: unknown): boolean {
    return height === undefined || height === null || (typeof height === "number" && Number.isFinite(height) && height > 0);
}

/** The options the card had for its size before 2.0. */
const REMOVED_OPTIONS = ["height_mode", "max_height", "row_step"];

/** The removed options a configuration still has. */
export function removedOptions(config: object): string[] {
    return REMOVED_OPTIONS.filter((name) => name in config);
}
