/**
 * A dashboard card for Finland's power system, from the fingrid integration's sensors.
 *
 * Its parts, each shown or left out: the grid's status in the header, production, consumption and the net flow beside a
 * map of the cross-border flows, the same flows as a list, the production by type, the wind, solar and consumption
 * forecasts for three days, and the emission factor, the non-fossil share and the batteries. The line layout is the
 * status on one row, which opens the whole card over itself.
 *
 * The card's height follows from its configuration. Everything but the chart keeps to lines that never wrap.
 */
import { LitElement, html, nothing } from "lit";
import type { PropertyValues, TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";
import { guard } from "lit/directives/guard.js";

import { chartOf, curves, share, timeAt } from "./chart";
import type { Chart } from "./chart";
import "./editor";
import { ALAND, BORDERS, FORECASTS, fingridSensors, forecastPoints, gridStatus, mixShares, value } from "./fingrid";
import type { Point, Sensors, Side, Status } from "./fingrid";
import { dayStarts, formatDay, formatMoment, formatNumber, languageOf, percentSign } from "./format";
import type { HomeAssistant } from "./hass";
import { browserLanguage, translate } from "./localize/localize";
import { lineRest, measureLine, placeDialog, problem } from "./look";
import type { LineFit, LinePart } from "./look";
import { direction, drawMap } from "./map";
import type { Flow } from "./map";
import { gapOf, hasHeader, heightPx, removedOptions, rowsOf, validChartRows, validHeight } from "./size";
import { styles } from "./styles";
import { CHART_ROWS, LAYOUTS, iconOf, shows, showsStatus } from "./types";
import type { FingridCardConfig } from "./types";

declare const __CARD_VERSION__: string;
const CARD_VERSION = __CARD_VERSION__;

const MIX_COLOURS: Record<string, string> = {
    nuclear: "var(--fingrid-nuclear-color, #a58bff)",
    hydro: "var(--fingrid-hydro-color, #4fa8f0)",
    wind: "var(--fingrid-wind-color, #45c779)",
    district_heating_cogeneration: "var(--fingrid-district-heating-color, #f0b440)",
    industrial_cogeneration: "var(--fingrid-industry-color, #f08a40)",
    reserve_and_small_scale: "var(--fingrid-other-color, #8fa0bd)",
};
const FORECAST_COLOURS: Record<string, string> = {
    consumption_forecast: "var(--primary-text-color)",
    wind_forecast: MIX_COLOURS.wind,
    solar_forecast: "var(--fingrid-solar-color, #ffd54f)",
};

const OPPOSITE: Record<Side, Side> = { up: "down", down: "up", left: "right", right: "left" };

/** A day whose line is in the chart's last fifth has no room for its name before the edge. */
const LAST_DAY_LABEL = 0.8;

/** The options that are the line's own, not the whole card's that it opens. */
const LINE_OPTIONS = ["layout", "grid_options", "layout_options", "visibility"];

export class FingridCard extends LitElement {
    static styles = styles;

    @property({ attribute: false }) public hass?: HomeAssistant;
    @property({ attribute: false }) public layout?: string;
    @state() private config?: FingridCardConfig;
    @state() private forecasts: Record<string, Point[]> = {};
    /** Whether the forecasts are being asked for, so a chart still without them doesn't say that there are none. */
    @state() private asking = false;
    /** The time on the chart pointed at. */
    @state() private hover?: number;
    @state() private lineFit: LineFit = { rest: "words", label: true };

    /** The sensors and what they were looked up from, as the lookup walks the whole entity registry. */
    private found?: { from: unknown; sensors: Sensors };
    private chart?: Chart;
    /** The forecast sensors' last updates when the forecast was last asked for, so it is asked again only when one moves on. */
    private forecastKey = "";
    private observed?: Element;
    private inner?: FingridCard;
    private readonly resizes = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(() => this.measure());

    public static getConfigElement(): HTMLElement {
        return document.createElement("fingrid-card-editor");
    }

    public static getStubConfig(): Record<string, unknown> {
        return {};
    }

    public setConfig(config: FingridCardConfig): void {
        const fail = (key: string, replacements?: Record<string, string>) => {
            throw new Error(translate(browserLanguage(), `errors.${key}`, replacements));
        };
        if (!config) {
            fail("invalid_configuration");
        }
        const removed = removedOptions(config);
        if (removed.length) {
            fail("removed_options", { options: removed.join(", ") });
        }
        if (!LAYOUTS.includes(config.layout ?? "full")) {
            fail("invalid_layout");
        }
        if (config.icon_color !== undefined && config.icon_color !== null && typeof config.icon_color !== "boolean") {
            fail("invalid_icon_color");
        }
        if (!validChartRows(config.chart_rows)) {
            fail("invalid_chart_rows");
        }
        if (!validHeight(config.height)) {
            fail("invalid_height");
        }
        // YAML reads a title such as 2026 as a number.
        this.config = { ...config, title: config.title === undefined || config.title === null ? undefined : String(config.title) };
    }

    // ---- The height ----

    /** In units of 50 px, for a masonry view. */
    public getCardSize(): number {
        return Math.ceil(heightPx(this.config ?? {}, false) / 50);
    }

    /** The rows follow from the configuration, and a card wider than one section would only have more air in it. */
    public getGridOptions(): Record<string, unknown> {
        const rows = rowsOf(this.config ?? {});
        return { columns: 12, min_columns: 12, max_columns: 12, rows, min_rows: rows, max_rows: rows };
    }

    private inDialog(): boolean {
        return this.hasAttribute("in-dialog");
    }

    // ---- The card's life ----

    public connectedCallback(): void {
        super.connectedCallback();
        // Back on the page, such as after a change of view, the line is watched again.
        if (this.hass) {
            this.requestUpdate();
        }
    }

    public disconnectedCallback(): void {
        super.disconnectedCallback();
        this.resizes?.disconnect();
        this.observed = undefined;
        this.stopFollowing();
        // Off the page a dialog keeps its open attribute, and would come back open but no longer placed over the card.
        this.renderRoot.querySelector<HTMLDialogElement>("dialog[open]")?.close();
    }

    /** Home Assistant hands over a new `hass` at every change of any state, and few of them are the integration's. */
    protected shouldUpdate(changed: PropertyValues): boolean {
        const previous = changed.get("hass") as HomeAssistant | undefined;
        const hass = this.hass;
        if (!previous || !hass || [...changed.keys()].some((key) => key !== "hass")) {
            return true;
        }
        return (
            previous.entities !== hass.entities ||
            previous.locale !== hass.locale ||
            previous.language !== hass.language ||
            previous.config?.time_zone !== hass.config?.time_zone ||
            previous.themes?.darkMode !== hass.themes?.darkMode ||
            Object.values(this.sensors()).some((id) => previous.states[id] !== hass.states[id])
        );
    }

    protected willUpdate(changed: PropertyValues): void {
        if (changed.size === 1 && changed.has("hover")) {
            return;
        }
        if (changed.has("hass") || changed.has("config")) {
            this.readForecasts();
        }
        this.chart = this.isLine() || !shows(this.config, "show_forecast") ? undefined : this.forecastChart();
        if (this.hover !== undefined && !this.chart?.times.includes(this.hover)) {
            this.hover = undefined;
        }
    }

    protected updated(changed: PropertyValues): void {
        super.updated(changed);
        if (this.inner && changed.has("hass")) {
            this.inner.hass = this.hass;
        }
        const line = this.renderRoot.querySelector(".look-line") ?? undefined;
        if (line !== this.observed) {
            this.resizes?.disconnect();
            if (line) {
                this.resizes?.observe(line);
            }
            this.observed = line;
        }
        this.measure();
    }

    private isLine(): boolean {
        return this.config?.layout === "line";
    }

    private measure(): void {
        if (this.isLine()) {
            const fit = measureLine(this.renderRoot, this.lineFit);
            if (fit.rest !== this.lineFit.rest) {
                this.lineFit = fit;
            }
        }
    }

    private sensors(): Sensors {
        const from = this.hass?.entities;
        if (!this.found || this.found.from !== from) {
            this.found = { from, sensors: this.hass ? fingridSensors(this.hass) : {} };
        }
        return this.found.sensors;
    }

    // ---- Drawing ----

    protected render(): TemplateResult | typeof nothing {
        if (!this.hass || !this.config) {
            return nothing;
        }
        const { config, hass } = this;
        const sensors = this.sensors();
        const header = hasHeader(config) || this.inDialog();
        const height = heightPx(config, this.layout === "grid", header);
        const card = (content: TemplateResult) =>
            html`<ha-card class=${hass.themes?.darkMode ? "dark" : ""} style="height: ${height}px">${content}</ha-card>`;
        const trouble = this.trouble(hass, sensors);
        if (this.isLine()) {
            return html`${card(trouble ? html`<div class="look-line look-line-inset">${trouble}</div>` : this.line(hass, sensors))}
                <dialog class="look-dialog" aria-label=${this.heading()} @close=${this.wholeClosed} @click=${this.wholeClicked}></dialog>`;
        }
        if (trouble) {
            return card(html`<div class="card">${this.ownHeader()} ${trouble}</div>`);
        }
        const totals = shows(config, "show_totals");
        const map = shows(config, "show_map");
        return card(
            html`<div class="card ${shows(config, "show_forecast") ? "charted" : ""}" style="gap: ${gapOf(config, height, header)}px">
                ${header ? this.header(hass, sensors) : nothing}
                ${
                    map || totals
                        ? html`<div class="overview ${map ? "mapped" : ""}">
                              ${map ? this.map(hass, sensors) : nothing} ${totals ? this.totals(hass, sensors) : nothing}
                          </div>`
                        : nothing
                }
                ${shows(config, "show_borders") ? this.borders(hass, sensors) : nothing}
                ${shows(config, "show_mix") ? this.mix(hass, sensors) : nothing}
                ${shows(config, "show_forecast") ? this.forecast(sensors) : nothing}
                ${shows(config, "show_details") ? this.details(hass, sensors) : nothing}
            </div>`,
        );
    }

    /** Why there is nothing to show: no sensors, or none of them has a reading. */
    private trouble(hass: HomeAssistant, sensors: Sensors): TemplateResult | undefined {
        const beside = this.isLine();
        const ids = Object.values(sensors);
        if (ids.length === 0) {
            return problem("missing", this.text("card.not_found"), { beside });
        }
        const silent = ids.every((id) => ["unavailable", "unknown"].includes(hass.states[id]?.state ?? "unavailable"));
        return silent ? problem("unavailable", this.text("card.unavailable"), { beside }) : undefined;
    }

    /** The header over a problem, with only the icon and the title that the configuration itself has, and a dialog's button. */
    private ownHeader(): TemplateResult | typeof nothing {
        const title = this.config?.title?.trim();
        const disc = this.config?.icon ? this.disc() : nothing;
        return title || disc !== nothing || this.inDialog()
            ? html`<div class="look-header">
                  ${disc} <span class="look-title" title=${title ?? nothing}>${title}</span> ${this.closeButton()}
              </div>`
            : nothing;
    }

    private closeButton(): TemplateResult | typeof nothing {
        return this.inDialog()
            ? html`<button
                  class="close"
                  title=${this.text("card.close")}
                  aria-label=${this.text("card.close")}
                  @click=${() => this.closest("dialog")?.close()}
              >
                  <ha-icon icon="mdi:close"></ha-icon>
              </button>`
            : nothing;
    }

    /** The icon, in the status's colour when there is a status and it is known. */
    private disc(status?: Status): TemplateResult | typeof nothing {
        const icon = iconOf(this.config);
        const tone = status && status.tone !== "none" && this.config?.icon_color !== false ? status.tone : "";
        return icon ? html`<div class="look-disc ${tone}"><ha-icon .icon=${icon}></ha-icon></div>` : nothing;
    }

    private header(hass: HomeAssistant, sensors: Sensors): TemplateResult {
        const title = this.heading();
        const statuses = showsStatus(this.config!) ? gridStatus(hass, sensors) : [];
        return html`<div class="look-header">
            ${this.disc(statuses[0])}
            <span class="look-title" title=${title}>${title}</span>
            ${statuses.map((status) => {
                const text = this.text(`status.${status.text}`);
                const content = html`<ha-icon .icon=${status.icon}></ha-icon><span>${text}</span>`;
                return this.tappable(status.entity, `pill ${status.tone}`, content, text);
            })}
            ${this.closeButton()}
        </div>`;
    }

    private totals(hass: HomeAssistant, sensors: Sensors): TemplateResult {
        const tile = (key: string, name: string, reading: number | undefined) => {
            if (!sensors[key]) {
                return nothing;
            }
            const label = this.text(`totals.${name}`);
            const shown = reading === undefined ? "–" : this.megawatts(reading);
            return this.tappable(
                sensors[key],
                "tile",
                html`<span class="cut tile-name" title=${label}>${label}</span>
                    <span class="cut tile-value" title=${shown}
                        >${reading === undefined ? shown : html`${this.number(reading)}<span class="unit"> MW</span>`}</span
                    >`,
            );
        };
        const net = value(hass, sensors, "net_export");
        return html`<div class="totals">
            ${tile("production", "production", value(hass, sensors, "production"))}
            ${tile("consumption", "consumption", value(hass, sensors, "consumption"))}
            ${tile("net_export", this.netName(net), net === undefined ? undefined : Math.abs(net))}
        </div>`;
    }

    /** The net flow is named by the way it goes, so its number needs no sign. */
    private netName(net: number | undefined): string {
        return direction(net) === "import" ? "net_import" : "net_export";
    }

    private flows(hass: HomeAssistant, sensors: Sensors): Flow[] {
        return [...BORDERS, ...(shows(this.config, "show_aland") ? [ALAND] : [])]
            .filter((border) => sensors[border.key])
            .map((border) => ({ border, reading: value(hass, sensors, border.key) }));
    }

    private map(hass: HomeAssistant, sensors: Sensors): TemplateResult {
        const flows = this.flows(hass, sensors);
        return html`<div class="map" role="group" aria-label=${this.text("card.map")}>
            ${drawMap(flows)}
            ${flows.map(({ border, reading }) => {
                const { top, x, align } = border.label;
                const name = this.text(`borders.${border.name}`);
                return html`<div class="place ${align}" style="top: ${top}px; left: ${x}px">
                    ${this.tappable(
                        sensors[border.key],
                        "flow",
                        html`<b>${reading === undefined ? "–" : this.number(Math.abs(reading))}</b><span>${name}</span>`,
                        `${name}, ${this.flowText(reading)}`,
                    )}
                </div>`;
            })}
        </div>`;
    }

    private flowText(reading: number | undefined): string {
        const way = direction(reading);
        const shown = reading === undefined ? "–" : this.megawatts(Math.abs(reading));
        return way === "still" ? shown : `${this.text(`borders.${way}`)} ${shown}`;
    }

    private borders(hass: HomeAssistant, sensors: Sensors): TemplateResult {
        return html`<div class="borders">
            ${this.flows(hass, sensors).map(({ border, reading }) => {
                const way = direction(reading);
                const icon = way === "still" ? "mdi:minus" : `mdi:arrow-${way === "export" ? border.out : OPPOSITE[border.out]}-bold`;
                const name = this.text(`borders.${border.name}`);
                return this.tappable(
                    sensors[border.key],
                    "border",
                    html`<ha-icon class=${way} .icon=${icon}></ha-icon><span class="cut name" title=${name}>${name}</span
                        ><span>${this.flowText(reading)}</span>`,
                );
            })}
        </div>`;
    }

    private mix(hass: HomeAssistant, sensors: Sensors): TemplateResult {
        const shares = mixShares(hass, sensors);
        return html`<div>
            <div class="bar">
                ${shares.map((one) => html`<span style="flex-grow: ${one.share}; background: ${MIX_COLOURS[one.key]}"></span>`)}
            </div>
            <div class="kinds">
                ${shares.map((one) =>
                    this.cell(
                        sensors[one.key],
                        this.text(`mix.${one.key}`),
                        one.value === undefined ? "–" : this.megawatts(one.value),
                        MIX_COLOURS[one.key],
                    ),
                )}
            </div>
        </div>`;
    }

    private details(hass: HomeAssistant, sensors: Sensors): TemplateResult {
        const units: Record<string, string> = {
            emission_factor_consumption: " g/kWh",
            non_fossil_share: percentSign(hass),
            battery_charging: " MW",
            battery_discharging: " MW",
        };
        return html`<div class="details">
            ${Object.entries(units)
                .filter(([key]) => sensors[key])
                .map(([key, unit]) => {
                    const reading = value(hass, sensors, key);
                    const shown = reading === undefined ? "–" : `${this.number(reading)}${unit}`;
                    return this.cell(sensors[key], this.text(`details.${key}`), shown);
                })}
        </div>`;
    }

    /** A reading with its name, half as wide as the card. */
    private cell(entity: string, name: string, reading: string, color?: string): TemplateResult {
        return this.tappable(
            entity,
            "cell",
            html`${color ? html`<i class="swatch" style="background: ${color}"></i>` : nothing}<span class="cut name" title=${name}
                    >${name}</span
                ><span>${reading}</span>`,
        );
    }

    /** A part that stands for a sensor, which a tap opens. A disabled sensor has none. */
    private tappable(entity: string | undefined, classes: string, content: TemplateResult, label?: string): TemplateResult {
        if (!entity) {
            return html`<div class=${classes} title=${label ?? nothing}>${content}</div>`;
        }
        const open = () =>
            this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: entity }, bubbles: true, composed: true }));
        return html`<div
            class=${classes}
            role="button"
            tabindex="0"
            title=${label ?? nothing}
            aria-label=${label ?? nothing}
            @click=${open}
            @keydown=${(event: KeyboardEvent) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    open();
                }
            }}
        >
            ${content}
        </div>`;
    }

    // ---- The forecasts ----

    private forecastChart(): Chart | undefined {
        const sensors = this.sensors();
        const series = Object.entries(FORECAST_COLOURS)
            .filter(([key]) => sensors[key])
            .map(([key, color]) => ({ key, color, points: this.forecasts[key] ?? [] }));
        return chartOf(series, Date.now(), (start, end) => dayStarts(this.hass, start, end));
    }

    private forecast(sensors: Sensors): TemplateResult {
        const chart = this.chart;
        const keys = Object.keys(FORECAST_COLOURS).filter((key) => sensors[key]);
        const rows = this.config?.chart_rows ?? CHART_ROWS.preferred;
        return html`<div class="chart" style="--chart-rows: ${rows}">
            <div
                class="plot look-plot"
                tabindex="0"
                role="img"
                aria-label=${this.text("forecast.label")}
                @pointerdown=${this.pointAt}
                @pointermove=${this.pointAt}
                @pointerleave=${(event: PointerEvent) => {
                    // A touch ends with the finger leaving, so the time it showed stays until the next touch.
                    if (event.pointerType !== "touch") {
                        this.hover = undefined;
                    }
                }}
                @keydown=${this.moveAlong}
                @blur=${() => (this.hover = undefined)}
            >
                ${guard([chart], () => (chart ? curves(chart) : nothing))}
                ${
                    chart
                        ? html`<span class="look-plate top">${this.megawatts(chart.top)}</span>
                              <span class="look-plate half">${this.number(chart.top / 2)}</span>
                              <div class="look-plate look-legend">
                                  ${keys.map(
                                      (key) =>
                                          html`<span
                                              ><i class="swatch" style="background: ${FORECAST_COLOURS[key]}"></i
                                              >${this.text(`forecast.${key}`)}</span
                                          >`,
                                  )}
                              </div>`
                        : this.asking
                          ? nothing
                          : problem("unavailable", this.text("forecast.unavailable"))
                }
                ${
                    chart && this.hover !== undefined
                        ? html`<i class="cursor" style="left: ${(share(chart.times, this.hover) * 100).toFixed(2)}%"></i>`
                        : nothing
                }
            </div>
            <div class="axis">
                ${chart?.days
                    .filter(({ x }) => x < LAST_DAY_LABEL)
                    .map(({ at, x }) => html`<span style="left: ${(x * 100).toFixed(2)}%">${formatDay(this.hass, at)}</span>`)}
            </div>
            ${chart && this.hover !== undefined ? this.tip(chart, this.hover) : nothing}
        </div>`;
    }

    /** The forecasts for the time pointed at. */
    private tip(chart: Chart, at: number): TemplateResult {
        const x = share(chart.times, at);
        const place = x < 0.5 ? `left: calc(${(x * 100).toFixed(2)}% + 12px)` : `right: calc(${((1 - x) * 100).toFixed(2)}% + 12px)`;
        return html`<div class="look-tip" style="${place}; top: 26px" aria-hidden="true">
            <b>${formatMoment(this.hass, at)}</b>
            ${chart.series.map(({ key, color, points }) => {
                const point = points.find(({ start }) => start === at);
                return point
                    ? html`<span
                          ><span><i class="swatch" style="background: ${color}"></i>${this.text(`forecast.${key}`)}</span
                          ><span>${this.megawatts(point.value)}</span></span
                      >`
                    : nothing;
            })}
        </div>`;
    }

    private readonly pointAt = (event: PointerEvent): void => {
        if (this.chart) {
            const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
            this.hover = timeAt(this.chart, (event.clientX - box.left) / box.width);
        }
    };

    /** The arrow keys move along the chart's times, Home and End to their ends. */
    private readonly moveAlong = (event: KeyboardEvent): void => {
        const times = this.chart?.times ?? [];
        const last = times.length - 1;
        const at = Math.max(0, times.indexOf(this.hover ?? times[0]));
        const next = { ArrowLeft: at - 1, ArrowRight: this.hover === undefined ? 0 : at + 1, Home: 0, End: last }[event.key];
        if (next !== undefined && last >= 0) {
            event.preventDefault();
            this.hover = times[Math.min(Math.max(next, 0), last)];
        }
    };

    /** Asks for the forecasts again when one of the forecast sensors has moved on, which it does each quarter of an hour. */
    private readForecasts(): void {
        if (!this.hass?.callWS || this.isLine() || !shows(this.config, "show_forecast")) {
            return;
        }
        const sensors = this.sensors();
        const ids = FORECASTS.map((key) => sensors[key]).filter((id): id is string => Boolean(id));
        const key = ids.map((id) => this.hass!.states[id]?.last_updated ?? "").join("|");
        if (ids.length === 0 || key === this.forecastKey) {
            return;
        }
        // Kept when the call fails too, so it is asked again when a forecast sensor next moves on, not on every update.
        this.forecastKey = key;
        this.asking = true;
        this.hass
            .callWS<{ response?: Record<string, unknown> }>({
                type: "call_service",
                domain: "fingrid",
                service: "get_forecast",
                target: { entity_id: ids },
                return_response: true,
            })
            .then((result) => {
                // A forecast that came back empty, as after a failed update, leaves the one before it on the chart.
                const read = FORECASTS.map((name) => [name, forecastPoints(result.response?.[sensors[name]])] as const);
                this.forecasts = { ...this.forecasts, ...Object.fromEntries(read.filter(([, points]) => points.length)) };
            })
            .catch((error: unknown) => console.error("fingrid-card: the forecasts couldn't be read", error))
            .finally(() => {
                // An earlier answer says nothing of a request that is still open.
                if (key === this.forecastKey) {
                    this.asking = false;
                }
            });
    }

    // ---- The line ----

    /** The grid's status on one row, with the consumption and the net flow, which opens the whole card. */
    private line(hass: HomeAssistant, sensors: Sensors): TemplateResult {
        const [status, ...others] = gridStatus(hass, sensors);
        const text = !status ? this.heading() : this.text(status.text === "normal" ? "status.grid_normal" : `status.${status.text}`);
        const consumption = value(hass, sensors, "consumption");
        const net = value(hass, sensors, "net_export");
        const rest: LinePart[] = [
            ...others.map((other) => ({ long: this.text(`status.${other.text}`), icon: other.icon, tone: other.tone })),
            ...(consumption === undefined
                ? []
                : [
                      {
                          long: `${this.text("totals.consumption")} ${this.megawatts(consumption)}`,
                          short: this.number(consumption),
                          icon: "mdi:home-lightning-bolt-outline",
                      },
                  ]),
            ...(net === undefined
                ? []
                : [
                      {
                          long: `${this.text(`totals.${this.netName(net)}`)} ${this.megawatts(Math.abs(net))}`,
                          short: this.number(Math.abs(net)),
                          icon: direction(net) === "import" ? "mdi:transmission-tower-import" : "mdi:transmission-tower-export",
                          minor: true,
                      },
                  ]),
        ];
        const label = [text, ...rest.map((part) => part.long)].filter(Boolean).join(", ");
        return html`<div
            class="look-line look-line-inset look-fit-${this.lineFit.rest}"
            role="button"
            tabindex="0"
            aria-haspopup="dialog"
            aria-label=${label}
            title=${label}
            @click=${this.openWhole}
            @keydown=${(event: KeyboardEvent) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    this.openWhole();
                }
            }}
        >
            ${this.disc(status)}
            <span class="look-line-main">${text}</span>
            ${lineRest(rest, this.lineFit)}
        </div>`;
    }

    private readonly openWhole = (): void => {
        const dialog = this.renderRoot.querySelector<HTMLDialogElement>(".look-dialog");
        if (!dialog || dialog.open || !this.config) {
            return;
        }
        const inner = document.createElement("fingrid-card") as FingridCard;
        inner.toggleAttribute("in-dialog", true);
        inner.setConfig(
            Object.fromEntries(Object.entries(this.config).filter(([key]) => !LINE_OPTIONS.includes(key))) as FingridCardConfig,
        );
        inner.hass = this.hass;
        this.inner = inner;
        dialog.replaceChildren(inner);
        dialog.showModal();
        this.place();
        this.dialogResizes?.observe(dialog);
        window.addEventListener("resize", this.place);
        window.addEventListener("scroll", this.place, true);
        void inner.updateComplete.then(this.place);
    };

    /** Over the card, where it stays through scrolls and resizes. */
    private readonly place = (): void => {
        const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog[open]");
        const card = this.renderRoot.querySelector<HTMLElement>("ha-card");
        if (dialog && card) {
            placeDialog(dialog, card);
        }
    };

    private readonly dialogResizes = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(this.place);

    private stopFollowing(): void {
        this.dialogResizes?.disconnect();
        window.removeEventListener("resize", this.place);
        window.removeEventListener("scroll", this.place, true);
    }

    private readonly wholeClosed = (): void => {
        this.stopFollowing();
        this.renderRoot.querySelector(".look-dialog")?.replaceChildren();
        this.inner = undefined;
        this.renderRoot.querySelector<HTMLElement>(".look-line")?.focus();
    };

    /** A tap on the backdrop, outside the dialog's box, closes it. */
    private readonly wholeClicked = (event: MouseEvent): void => {
        const dialog = event.currentTarget as HTMLDialogElement;
        const box = dialog.getBoundingClientRect();
        const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
        if (event.target === dialog && outside) {
            dialog.close();
        }
    };

    // ---- Texts ----

    /** A title of only spaces is none. */
    private heading(): string {
        return this.config?.title?.trim() ?? this.text("common.name");
    }

    private megawatts(reading: number): string {
        return `${this.number(reading)} MW`;
    }

    private number(reading: number): string {
        return formatNumber(this.hass, reading);
    }

    private text(key: string): string {
        return translate(languageOf(this.hass), key);
    }
}

interface CardRegistration {
    type: string;
    name: string;
    description: string;
    documentationURL?: string;
    preview?: boolean;
}

if (!customElements.get("fingrid-card")) {
    console.info(
        `%c  FINGRID-CARD \n%c  ${CARD_VERSION}    `,
        "color: lightblue; font-weight: bold; background: black",
        "color: white; font-weight: bold; background: dimgray",
    );

    const registry = window as unknown as { customCards?: CardRegistration[] };
    registry.customCards = registry.customCards ?? [];
    registry.customCards.push({
        type: "fingrid-card",
        name: translate(browserLanguage(), "common.name"),
        description: translate(browserLanguage(), "common.description"),
        documentationURL: "https://github.com/jesmak/fingrid#fingrid-card",
        preview: true,
    });
    customElements.define("fingrid-card", FingridCard);
}

declare global {
    interface HTMLElementTagNameMap {
        "fingrid-card": FingridCard;
    }
}
