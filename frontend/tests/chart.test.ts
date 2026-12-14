import { describe, expect, it } from "vitest";

import { chartOf, share, timeAt } from "../src/chart";

const Q = 900_000;
const series = (key: string, starts: number[]) => ({ key, color: "red", points: starts.map((start) => ({ start, value: 1000 })) });

describe("the chart", () => {
    it("starts from the quarter under way", () => {
        const chart = chartOf([series("wind", [0, Q, 2 * Q, 3 * Q])], 1.5 * Q, () => []);
        expect(chart?.times).toEqual([Q, 2 * Q, 3 * Q]);
        expect(chart?.series[0].points).toHaveLength(3);
    });

    it("spans the series together, though one is shorter", () => {
        const chart = chartOf([series("wind", [Q, 2 * Q]), series("solar", []), series("consumption", [0, Q, 4 * Q])], 0, () => []);
        expect(chart?.times).toEqual([0, Q, 2 * Q, 4 * Q]);
    });

    it("is none once its forecasts have run out", () => {
        expect(chartOf([series("wind", [0, Q])], 10 * Q, () => [])).toBeUndefined();
        expect(chartOf([], 0, () => [])).toBeUndefined();
    });

    it("finds the time pointed at, within its ends", () => {
        const chart = chartOf([series("wind", [0, Q, 2 * Q])], 0, () => [])!;
        expect(timeAt(chart, 0.45)).toBe(Q);
        expect(timeAt(chart, -1)).toBe(0);
        expect(timeAt(chart, 2)).toBe(2 * Q);
        expect(share(chart.times, Q)).toBe(0.5);
    });
});
