import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import "../src/editor";
import type { FingridCardEditor } from "../src/editor";
import type { FingridCardConfig } from "../src/types";

type Form = HTMLElement & {
    data: Record<string, unknown>;
    schema: { name: string; selector?: { select?: { options: { value: string }[] } } }[];
};

async function editor(
    config: Partial<FingridCardConfig> = {},
): Promise<{ element: FingridCardEditor; form: Form; sent: FingridCardConfig[] }> {
    const element = document.createElement("fingrid-card-editor");
    element.setConfig({ type: "custom:fingrid-card", ...config });
    element.hass = { states: {}, locale: { language: "en" } };
    const sent: FingridCardConfig[] = [];
    element.addEventListener("config-changed", (event) => sent.push((event as CustomEvent<{ config: FingridCardConfig }>).detail.config));
    document.body.append(element);
    await element.updateComplete;
    return { element, form: element.renderRoot.querySelector<Form>("ha-form")!, sent };
}

const change = (form: Form, value: Record<string, unknown>) =>
    form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.data, ...value } } }));
const offered = (form: Form) => form.schema.find(({ name }) => name === "shown")?.selector?.select?.options.map(({ value }) => value);

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
    document.body.replaceChildren();
    vi.useRealTimers();
});

describe("the parts shown", () => {
    it("are ticked as the card has them, and only what differs from the defaults is written", async () => {
        const { form, sent } = await editor({ show_mix: false });
        expect(form.data.shown).toEqual(["show_status", "show_totals", "show_map", "show_aland", "show_forecast", "show_details"]);
        change(form, { shown: ["show_status", "show_map", "show_aland", "show_borders", "show_mix", "show_forecast", "show_details"] });
        expect(sent).toEqual([{ type: "custom:fingrid-card", show_totals: false, show_borders: true }]);
    });

    it("offer Åland only with the map or the list, and keep its setting while it isn't offered", async () => {
        const { element, form, sent } = await editor({ show_map: false, show_aland: false });
        expect(offered(form)).not.toContain("show_aland");
        change(form, { shown: ["show_status"] });
        expect(sent[0]).toMatchObject({ show_aland: false });
        element.setConfig({ type: "custom:fingrid-card" });
        await element.updateComplete;
        expect(offered(form)).toContain("show_aland");
    });

    it("bring the chart's height with the forecasts only", async () => {
        const names = async (config: Partial<FingridCardConfig>) => (await editor(config)).form.schema.map(({ name }) => name);
        expect(await names({})).toContain("chart_rows");
        expect(await names({ show_forecast: false })).not.toContain("chart_rows");
    });
});

describe("the icon", () => {
    const names = async (config: Partial<FingridCardConfig>) => (await editor(config)).form.schema.map(({ name }) => name);

    it("has its colour's switch only while there is an icon and a status", async () => {
        expect(await names({})).toContain("icon_color");
        expect(await names({ icon: "" })).not.toContain("icon_color");
        expect(await names({ show_status: false })).not.toContain("icon_color");
        expect(await names({ show_status: false, layout: "line" })).toContain("icon_color");
    });

    it("is shown as the default, and an emptied one is written as none", async () => {
        const { form, sent } = await editor();
        expect(form.data).toMatchObject({ icon: "mdi:transmission-tower", icon_color: true });
        change(form, { title: undefined });
        change(form, { icon: undefined });
        change(form, { icon: "mdi:transmission-tower", icon_color: false });
        vi.runAllTimers();
        expect(sent.slice(-2)).toEqual([
            { type: "custom:fingrid-card", icon: "" },
            { type: "custom:fingrid-card", icon_color: false },
        ]);
    });
});

it("names the default title in the title's helper", async () => {
    const { form } = await editor();
    const helper = (form as unknown as { computeHelper: (entry: { name: string }) => string }).computeHelper({ name: "title" });
    expect(helper).toContain("the title shown is Fingrid.");
});

it("a typed title is sent once typing pauses, and a cleared one is left out", async () => {
    const { form, sent } = await editor({ title: "Grid", height: 500 });
    change(form, { title: "Grid now" });
    expect(sent).toEqual([]);
    vi.runAllTimers();
    expect(sent).toEqual([{ type: "custom:fingrid-card", title: "Grid now", height: 500 }]);
    change(form, { title: "" });
    vi.runAllTimers();
    expect(sent[1]).toEqual({ type: "custom:fingrid-card", height: 500 });
});
