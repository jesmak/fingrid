/**
 * The card's visual editor, in the order the card is read: the layout, the header, the parts shown and the chart's
 * height. Home Assistant provides ha-form and the selectors.
 */
import { LitElement, html, nothing } from "lit";
import type { TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";

import { Typing, helperOf, layoutField, shownField, typedOnly } from "./editor-parts";
import { languageOf } from "./format";
import type { HomeAssistant } from "./hass";
import { translate } from "./localize/localize";
import { CHART_ROWS, DEFAULTS, DEFAULT_ICON, LAYOUTS, PARTS, iconOf, shows, showsStatus } from "./types";
import type { FingridCardConfig, Part } from "./types";

type FormData = Record<string, unknown>;

const FORM_DEFAULTS: FormData = { layout: "full", icon: DEFAULT_ICON, icon_color: true, chart_rows: CHART_ROWS.preferred };

/** The parts offered. Åland is on the map and in the list, so it is there only while either is shown. */
function offered(config: FingridCardConfig): Part[] {
    const flows = shows(config, "show_map") || shows(config, "show_borders");
    return PARTS.filter((part) => part !== "show_aland" || flows);
}

export class FingridCardEditor extends LitElement {
    @property({ attribute: false }) public hass?: HomeAssistant;
    @state() private config: FingridCardConfig = { type: "custom:fingrid-card" };
    private readonly typing = new Typing(this, () => this.send());

    public setConfig(config: FingridCardConfig): void {
        this.config = { ...config };
    }

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass) {
            return nothing;
        }
        const text = (key: string) => this.text(key);
        const parts = offered(this.config);
        const schema = [
            layoutField(LAYOUTS, text),
            { name: "title", selector: { text: {} } },
            { name: "icon", selector: { icon: {} } },
            // The colour is the status's, so a card that doesn't show the status has none to give.
            ...(iconOf(this.config) && showsStatus(this.config) ? [{ name: "icon_color", selector: { boolean: {} } }] : []),
            shownField(parts, (part) => text(`editor.${part}`)),
            ...(shows(this.config, "show_forecast")
                ? [{ name: "chart_rows", selector: { number: { min: CHART_ROWS.least, max: CHART_ROWS.most, step: 1, mode: "box" } } }]
                : []),
        ];
        return html`<ha-form
            .hass=${this.hass}
            .data=${{ ...FORM_DEFAULTS, ...this.config, shown: parts.filter((part) => shows(this.config, part)) }}
            .schema=${schema}
            .computeLabel=${(entry: { name: string }) => text(`editor.${entry.name}`)}
            .computeHelper=${(entry: { name: string }) => helperOf(text, entry.name, text("common.name"))}
            @value-changed=${this.valueChanged}
        ></ha-form>`;
    }

    private valueChanged(event: CustomEvent<{ value: FormData }>): void {
        event.stopPropagation();
        const { shown, ...value } = event.detail.value as FormData & { shown?: Part[] };
        // The form's values with the configuration's keys in their order, so the YAML doesn't reshuffle at every change.
        const order = [...Object.keys(this.config).filter((key) => key in value), ...Object.keys(value)];
        const config = Object.fromEntries(order.map((key) => [key, value[key]])) as FingridCardConfig;
        for (const part of offered(this.config)) {
            config[part] = (shown ?? []).includes(part);
        }
        // An emptied icon is none, as one left out is the default.
        config.icon ??= "";
        // The defaults are shown in the form but left out of the configuration.
        const defaults: FormData = { ...FORM_DEFAULTS, ...DEFAULTS };
        for (const [key, set] of Object.entries(config)) {
            if (set === undefined || set === null || (set === "" && key !== "icon") || set === defaults[key]) {
                delete config[key];
            }
        }
        const waits = typedOnly(config, this.config, ["title", "chart_rows"]);
        this.config = config;
        this.typing.changed(waits);
    }

    private send(): void {
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
    }

    private text(key: string): string {
        return translate(languageOf(this.hass), key);
    }
}

if (!customElements.get("fingrid-card-editor")) {
    customElements.define("fingrid-card-editor", FingridCardEditor);
}

declare global {
    interface HTMLElementTagNameMap {
        "fingrid-card-editor": FingridCardEditor;
    }
}
