import type { ActionConfig, LovelaceCardConfig } from "./hass";

/** `full` is the whole card, `line` the grid's status on one row that opens the whole card. */
export type Layout = "full" | "line";
export const LAYOUTS: Layout[] = ["full", "line"];

/** Whether each part shows unless set otherwise, in the order the card has them. The border list repeats the map. */
export const DEFAULTS = {
    /** The power system state and the shortage status in the header. */
    show_status: true,
    /** Production, consumption and net export. */
    show_totals: true,
    show_map: true,
    /** The cross-border flows as a list. */
    show_borders: false,
    /** Sweden–Åland on the map and in the list. */
    show_aland: true,
    show_mix: true,
    show_forecast: true,
    /** The emission factor, the non-fossil share and the batteries. */
    show_details: true,
} as const;

export type Part = keyof typeof DEFAULTS;
export const PARTS = Object.keys(DEFAULTS) as Part[];

/** The forecast chart's height in a sections view's rows. */
export const CHART_ROWS = { least: 2, most: 8, preferred: 2 };

export interface ActionsConfig {
    tap_action?: ActionConfig;
    hold_action?: ActionConfig;
    double_tap_action?: ActionConfig;
}

export interface FingridCardConfig extends LovelaceCardConfig, ActionsConfig, Partial<Record<Part, boolean>> {
    layout?: Layout;
    /** Left out, Fingrid. Only spaces is no title. */
    title?: string;
    icon?: string;
    chart_rows?: number;
    /** The card's height in pixels, for a dashboard fitted by the pixel. Set in YAML only. */
    height?: number;
}

export function shows(config: Partial<FingridCardConfig> | undefined, part: Part): boolean {
    const value = config?.[part];
    return typeof value === "boolean" ? value : DEFAULTS[part];
}
