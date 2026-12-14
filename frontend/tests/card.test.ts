import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import "../src/fingrid-card";
import type { FingridCard } from "../src/fingrid-card";
import type { HassEntity, HomeAssistant } from "../src/hass";
import type { FingridCardConfig } from "../src/types";

const NOW = "2026-11-22T18:05:00Z";
const STATES: Record<string, string> = {
    power_system_state: "normal",
    shortage_status: "normal",
    production: "10874",
    consumption: "12394",
    net_export: "-1523",
    export_norway: "-66",
    export_northern_sweden: "unavailable",
    export_central_sweden: "0.2",
    export_estonia: "64",
    export_aland_sweden: "-51",
    nuclear: "4177",
    hydro: "unavailable",
    emission_factor_consumption: "56",
    non_fossil_share: "81",
    wind_forecast: "5120",
};
const id = (key: string) => `sensor.fingrid_${key}`;

type CallWS = ReturnType<typeof vi.fn>;

function home(changes: Record<string, string> = {}, callWS: CallWS = forecast(), updated = NOW): HomeAssistant {
    const states = Object.entries({ ...STATES, ...changes });
    return {
        states: Object.fromEntries(
            states.map(([key, state]): [string, HassEntity] => [
                id(key),
                { entity_id: id(key), state, last_changed: updated, last_updated: updated, attributes: {} },
            ]),
        ),
        entities: Object.fromEntries(states.map(([key]) => [id(key), { entity_id: id(key), platform: "fingrid", translation_key: key }])),
        locale: { language: "en" },
        callWS: callWS as unknown as HomeAssistant["callWS"],
    };
}

const rows = (...values: number[]) =>
    values.map((value, index) => ({ start: new Date(Date.parse("2026-11-22T18:00:00Z") + index * 900_000).toISOString(), value }));
const forecast = (...values: number[]) =>
    vi.fn().mockResolvedValue({ response: { [id("wind_forecast")]: { forecast: rows(...(values.length ? values : [100, 200, 300])) } } });

async function card(config: Partial<FingridCardConfig> = {}, hass = home()): Promise<FingridCard> {
    const element = document.createElement("fingrid-card");
    element.setConfig({ type: "custom:fingrid-card", ...config });
    element.hass = hass;
    document.body.append(element);
    await settle(element);
    return element;
}

async function settle(element: FingridCard): Promise<void> {
    for (let turn = 0; turn < 5; turn++) {
        await element.updateComplete;
        await Promise.resolve();
    }
}

const texts = (element: FingridCard, selector: string) =>
    [...element.renderRoot.querySelectorAll(selector)].map((part) => part.textContent?.replace(/\s+/g, " ").trim());

beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"], now: new Date(NOW) });
});

afterEach(() => {
    document.body.replaceChildren();
    vi.useRealTimers();
    vi.restoreAllMocks();
});

describe("the configuration", () => {
    const refused = (config: Record<string, unknown>) => () =>
        document.createElement("fingrid-card").setConfig({ type: "custom:fingrid-card", ...config });

    it("is refused with an option that is gone, which the error names", () => {
        expect(refused({ height_mode: "fixed", row_step: "half" })).toThrow(/height_mode, row_step/);
    });

    it("is refused with a value the card doesn't know", () => {
        expect(refused({ layout: "compact" })).toThrow(/layout/);
        expect(refused({ chart_rows: 1 })).toThrow(/chart_rows/);
        expect(refused({ height: "400px" })).toThrow(/height/);
        expect(refused({ height: 400 })).not.toThrow();
    });

    it("reads a title that YAML made a number as text", async () => {
        const element = await card({ title: 2026 as unknown as string });
        expect(texts(element, ".look-title")).toEqual(["2026"]);
    });

    it("gives the rows, and one section as the width", async () => {
        const element = await card();
        expect(element.getGridOptions()).toEqual({
            columns: 12,
            min_columns: 12,
            max_columns: 12,
            rows: 11,
            min_rows: 11,
            max_rows: 11,
        });
        element.setConfig({ type: "custom:fingrid-card", layout: "line" });
        expect(element.getGridOptions()).toMatchObject({ rows: 1, max_rows: 1 });
    });
});

describe("the parts", () => {
    it("name the net flow by the way it goes, without a sign", async () => {
        expect(texts(await card(), ".tile")[2]).toBe("Net import 1,523 MW");
        expect(texts(await card({}, home({ net_export: "1880" })), ".tile")[2]).toBe("Net export 1,880 MW");
        expect(texts(await card({}, home({ net_export: "unavailable" })), ".tile")[2]).toBe("Net export –");
    });

    it("draw each flow the way it goes, and one without a reading or at zero without a head", async () => {
        const element = await card();
        expect(texts(element, ".flow")).toEqual(["66Norway", "–Northern Sweden", "0Central Sweden", "64Estonia", "51Åland–Sweden"]);
        expect(element.renderRoot.querySelectorAll(".map g.import")).toHaveLength(2);
        expect(element.renderRoot.querySelectorAll(".map g.export")).toHaveLength(1);
        expect(element.renderRoot.querySelectorAll(".map line.still")).toHaveLength(2);
    });

    it.each([
        ["into Finland", "-66", "-64", "-51", ["down", "up", "right"]],
        ["out of Finland", "66", "64", "51", ["up", "down", "left"]],
    ])("point the arrows %s, on the map and in the list", async (_name, norway, estonia, aland, ways) => {
        const readings = { export_norway: norway, export_estonia: estonia, export_aland_sweden: aland, export_central_sweden: "0" };
        const element = await card({ show_borders: true }, home(readings));
        const pointed = [...element.renderRoot.querySelectorAll(".map g line")].map((line) => {
            const [x1, y1, x2, y2] = ["x1", "y1", "x2", "y2"].map((name) => Number(line.getAttribute(name)));
            const across = Math.abs(x2 - x1) > Math.abs(y2 - y1);
            return across ? (x2 > x1 ? "right" : "left") : y2 > y1 ? "down" : "up";
        });
        expect(pointed).toEqual(ways);
        const icons = [...element.renderRoot.querySelectorAll<HTMLElement & { icon: string }>(".border ha-icon:not(.still)")];
        expect(icons.map(({ icon }) => icon)).toEqual(ways.map((way) => `mdi:arrow-${way}-bold`));
    });

    it("leave out the total of a sensor that is disabled", async () => {
        const hass = home();
        delete hass.entities![id("consumption")];
        expect(texts(await card({}, hass), ".tile")).toEqual(["Production 10,874 MW", "Net import 1,523 MW"]);
    });

    it("list the flows with their way in words", async () => {
        const element = await card({ show_borders: true, show_aland: false });
        expect(texts(element, ".border")).toEqual(["Norwayimport 66 MW", "Northern Sweden–", "Central Sweden0 MW", "Estoniaexport 64 MW"]);
    });

    it("keep the place of a type without a reading, and leave out one without a sensor", async () => {
        expect(texts(await card(), ".kinds .cell")).toEqual(["Nuclear4,177 MW", "Hydro–"]);
        expect(texts(await card(), ".details .cell")).toEqual(["Emission factor56 g/kWh", "Non-fossil81%"]);
    });

    it("say so when the integration isn't there", async () => {
        const element = await card({}, { states: {}, entities: {}, locale: { language: "en" } });
        expect(texts(element, "ha-card")).toEqual(["The Fingrid integration isn't set up"]);
    });
});

describe("a tap", () => {
    it("acts on the sensor of the part tapped", async () => {
        const element = await card({ tap_action: { action: "more-info" } });
        const sent: unknown[] = [];
        element.addEventListener("hass-action", (event) => sent.push((event as CustomEvent).detail));
        for (const selector of [".pill", ".tile", ".flow", ".kinds .cell", ".details .cell"]) {
            element.renderRoot.querySelector<HTMLElement>(selector)!.click();
        }
        expect(sent).toMatchObject(
            ["power_system_state", "production", "export_norway", "nuclear", "emission_factor_consumption"].map((key) => ({
                action: "tap",
                config: { entity: id(key) },
            })),
        );
    });

    it("on another reading right after one isn't a double tap", async () => {
        vi.useFakeTimers({ now: new Date(NOW), toFake: ["Date", "setTimeout", "clearTimeout"] });
        const element = await card({ double_tap_action: { action: "toggle" } });
        const sent: unknown[] = [];
        element.addEventListener("hass-action", (event) => sent.push((event as CustomEvent).detail));
        const [first, second] = element.renderRoot.querySelectorAll<HTMLElement>(".tile");
        first.click();
        second.click();
        vi.advanceTimersByTime(300);
        expect(sent).toMatchObject(["production", "consumption"].map((key) => ({ action: "tap", config: { entity: id(key) } })));
    });

    it("has nothing to act on when every action is none", async () => {
        const element = await card({ tap_action: { action: "none" } });
        expect(element.renderRoot.querySelectorAll("[role=button]")).toHaveLength(0);
    });
});

describe("the forecast", () => {
    it("is asked for once, and again only when a forecast sensor moves on", async () => {
        const callWS = forecast();
        const element = await card({}, home({}, callWS));
        expect(callWS).toHaveBeenCalledTimes(1);
        expect(callWS.mock.calls[0][0]).toMatchObject({
            domain: "fingrid",
            service: "get_forecast",
            target: { entity_id: [id("wind_forecast")] },
        });
        element.hass = home({ nuclear: "4300" }, callWS);
        await settle(element);
        expect(callWS).toHaveBeenCalledTimes(1);
        element.hass = home({}, callWS, "2026-11-22T18:15:00Z");
        await settle(element);
        expect(callWS).toHaveBeenCalledTimes(2);
    });

    it.each([
        ["failed", vi.fn().mockRejectedValue(new Error("not loaded"))],
        ["came back empty", vi.fn().mockResolvedValue({ response: { [id("wind_forecast")]: { forecast: [] } } })],
    ])("that %s leaves the one before it, and says so only without one", async (_name, broken) => {
        vi.spyOn(console, "error").mockImplementation(() => undefined);
        const element = await card();
        element.hass = home({}, broken, "2026-11-22T18:15:00Z");
        await settle(element);
        expect(broken).toHaveBeenCalled();
        expect(element.renderRoot.querySelectorAll(".series")).toHaveLength(1);
        const fresh = await card({}, home({}, broken));
        expect(texts(fresh, ".plot .message")).toEqual(["The forecast isn't available"]);
    });

    it("shows the values at the time the arrow keys move to", async () => {
        const element = await card();
        const press = async (key: string) => {
            element.renderRoot.querySelector(".plot")!.dispatchEvent(new KeyboardEvent("keydown", { key }));
            await element.updateComplete;
            return texts(element, ".look-tip > span");
        };
        expect(await press("ArrowRight")).toEqual(["Wind100 MW"]);
        expect(await press("ArrowRight")).toEqual(["Wind200 MW"]);
        expect(await press("End")).toEqual(["Wind300 MW"]);
    });
});

describe("the line", () => {
    it("says the grid's status first, and a problem by its name", async () => {
        const normal = await card({ layout: "line" });
        expect(texts(normal, ".look-line-main")).toEqual(["Grid normal"]);
        expect(texts(normal, ".look-rest-long")).toEqual(["Consumption 12,394 MW · Net import 1,523 MW"]);
        const bad = await card({ layout: "line" }, home({ power_system_state: "weakened", shortage_status: "shortage" }));
        expect(texts(bad, ".look-line-main")).toEqual(["Electricity shortage"]);
        expect(texts(bad, ".look-rest-long")[0]).toContain("Grid weakened");
    });

    it("asks for no forecast, and opens the whole card with the rest of its configuration", async () => {
        const callWS = forecast();
        const element = await card({ layout: "line", show_mix: false, title: "Grid" }, home({}, callWS));
        expect(callWS).not.toHaveBeenCalled();
        element.renderRoot.querySelector<HTMLElement>(".look-line")!.click();
        const inner = element.renderRoot.querySelector<FingridCard>("dialog fingrid-card")!;
        await settle(inner);
        expect(texts(inner, ".look-title")).toEqual(["Grid"]);
        expect(inner.renderRoot.querySelector(".chart")).not.toBeNull();
        expect(inner.renderRoot.querySelector(".kinds")).toBeNull();
        inner.renderRoot.querySelector<HTMLElement>(".close")!.click();
        await settle(element);
        expect(element.renderRoot.querySelector("dialog fingrid-card")).toBeNull();
    });

    it("closes the whole card when it leaves the page", async () => {
        const element = await card({ layout: "line" });
        element.renderRoot.querySelector<HTMLElement>(".look-line")!.click();
        expect(element.renderRoot.querySelector("dialog")!.open).toBe(true);
        element.remove();
        expect(element.renderRoot.querySelector("dialog")!.open).toBe(false);
    });
});
