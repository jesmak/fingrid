import { describe, expect, it } from "vitest";

import { gapOf, hasHeader, heightPx, leastHeight, removedOptions, rowsOf, validChartRows, validHeight } from "../src/size";
import type { FingridCardConfig } from "../src/types";

const none = {
    show_status: false,
    show_totals: false,
    show_map: false,
    show_borders: false,
    show_mix: false,
    show_forecast: false,
    show_details: false,
} satisfies Partial<FingridCardConfig>;

describe("the card's rows", () => {
    it("add up from the parts shown", () => {
        expect(rowsOf({})).toBe(11);
        expect(rowsOf({ show_mix: false, show_forecast: false, show_details: false })).toBe(6);
        expect(rowsOf({ show_status: false, show_totals: false, show_map: false })).toBe(6);
        expect(rowsOf({ layout: "line" })).toBe(1);
    });

    it("are the same with the totals beside the map and without them", () => {
        expect(leastHeight({ show_totals: false })).toBe(leastHeight({}));
        expect(leastHeight({ ...none, show_totals: true })).toBe(34 + 32 + 12 + 62);
    });

    it("count Åland's row only in the list of flows", () => {
        expect(leastHeight({ show_aland: false })).toBe(leastHeight({}));
        expect(leastHeight({ show_borders: true }) - leastHeight({ show_borders: true, show_aland: false })).toBe(30);
    });

    it("follow the chart's height", () => {
        expect(rowsOf({ chart_rows: 5 })).toBe(rowsOf({}) + 3);
    });
});

describe("a height in pixels", () => {
    it("is the card's own outside a sections view, and whole rows in one", () => {
        expect(heightPx({ height: 800 }, false)).toBe(800);
        expect(heightPx({ height: 800 }, true)).toBe(13 * 64 - 8);
        expect(rowsOf({ height: 800 })).toBe(13);
    });

    it("is never less than the parts need", () => {
        expect(heightPx({ height: 100 }, false)).toBe(leastHeight({}));
        expect(rowsOf({ height: 100 })).toBe(rowsOf({}));
        expect(heightPx({ height: 300, layout: "line" }, false)).toBe(56);
    });
});

describe("the header", () => {
    it("goes only without a title, an icon and the status", () => {
        expect(hasHeader({ show_status: false, icon: "" })).toBe(true);
        expect(hasHeader({ title: " ", icon: "" })).toBe(true);
        expect(hasHeader({ title: " ", show_status: false, icon: "mdi:flash" })).toBe(true);
        expect(hasHeader({ title: " ", show_status: false })).toBe(true);
        expect(hasHeader({ title: " ", show_status: false, icon: "" })).toBe(false);
    });
});

describe("the gap", () => {
    it("widens only when no part can grow into what the rows leave over", () => {
        const still = { ...none, show_mix: true, show_details: true };
        expect(gapOf(still, leastHeight(still) + 10)).toBe(17);
        expect(gapOf(still, leastHeight(still) + 60)).toBe(24);
        expect(gapOf({}, 2000)).toBe(12);
        expect(gapOf(none, 500)).toBe(12);
    });
});

it("the chart takes 2 to 8 whole rows", () => {
    expect([undefined, 2, 8].every(validChartRows)).toBe(true);
    expect([1, 9, 2.5, "3"].some(validChartRows)).toBe(false);
});

it("a height is a number above zero", () => {
    expect([undefined, 1, 440.5].every(validHeight)).toBe(true);
    expect([0, -5, "440", Number.NaN].some(validHeight)).toBe(false);
});

it("the options gone are found in a configuration", () => {
    expect(removedOptions({ type: "custom:fingrid-card", height: 400, height_mode: "fixed", row_step: "half" })).toEqual([
        "height_mode",
        "row_step",
    ]);
});
