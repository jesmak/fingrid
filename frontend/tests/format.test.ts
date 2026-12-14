import { expect, it } from "vitest";

import { dayStarts, formatMoment, formatNumber } from "../src/format";
import type { HomeAssistant } from "../src/hass";

const home = (locale: HomeAssistant["locale"], time_zone = "Europe/Helsinki"): HomeAssistant => ({
    states: {},
    locale,
    config: { time_zone },
});

it("numbers follow the profile's number format, and never read -0", () => {
    expect(formatNumber(home({ language: "en" }), 12394.4)).toBe("12,394");
    expect(formatNumber(home({ language: "en", number_format: "none" }), 12394.4)).toBe("12394");
    expect(formatNumber(home({ language: "en", number_format: "decimal_comma" }), 12394.4)).toBe("12.394");
    expect(formatNumber(home({ language: "en" }), -0.4)).toBe("0");
});

it("days start at midnight in the zone chosen, across a change of clocks", () => {
    const start = Date.parse("2026-10-24T12:00:00Z");
    const end = Date.parse("2026-10-26T12:00:00Z");
    const starts = (zone: "local" | "server") => dayStarts(home({ time_zone: zone }), start, end).map((at) => new Date(at).toISOString());
    expect(starts("server")).toEqual(["2026-10-24T21:00:00.000Z", "2026-10-25T22:00:00.000Z"]);
    expect(starts("local")).toEqual(["2026-10-25T00:00:00.000Z", "2026-10-26T00:00:00.000Z"]);
});

it("a time follows the clock chosen", () => {
    const at = Date.parse("2026-01-15T16:15:00Z");
    expect(formatMoment(home({ language: "en", time_zone: "server", time_format: "24" }), at)).toContain("18:15");
    expect(formatMoment(home({ language: "en", time_zone: "server", time_format: "12" }), at)).toMatch(/6:15\sPM/);
});
