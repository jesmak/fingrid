/** Numbers and times as the user's Home Assistant writes them. */
import type { HomeAssistant } from "./hass";
import { browserLanguage } from "./localize/localize";

export function languageOf(hass: HomeAssistant | undefined): string {
    return hass?.locale?.language ?? hass?.language ?? browserLanguage();
}

/**
 * The locales Home Assistant's number format setting asks for, as its own frontend reads it: `numberFormatToLocale`, except
 * none, which `formatNumberToParts` writes in en-US without grouping.
 */
function numberLocale(format: string | undefined, language: string): string | string[] | undefined {
    switch (format) {
        case "comma_decimal":
            return ["en-US", "en"];
        case "decimal_comma":
            return ["de", "es", "it"];
        case "space_comma":
            return ["fr", "sv", "cs"];
        case "quote_decimal":
            return ["de-CH"];
        case "none":
            return "en-US";
        case "system":
            return undefined;
        default:
            return language;
    }
}

/** A formatter is slow to make and the tooltip redraws on every move of the pointer, so each kind is made once. */
const made = new Map<string, Intl.NumberFormat | Intl.DateTimeFormat>();
function once<T extends Intl.NumberFormat | Intl.DateTimeFormat>(key: string, make: () => T): T {
    const known = made.get(key) ?? make();
    made.set(key, known);
    return known as T;
}

/** A whole number. Added to zero, as a small negative one would be written as -0. */
export function formatNumber(hass: HomeAssistant | undefined, value: number): string {
    const language = languageOf(hass);
    const format = hass?.locale?.number_format;
    return once(
        `${language}|${format}`,
        () =>
            new Intl.NumberFormat(numberLocale(format, language), {
                maximumFractionDigits: 0,
                useGrouping: format === "none" ? false : undefined,
            }),
    ).format(Math.round(value) + 0);
}

/** The percent sign, after a space in the languages that have one, as the frontend's `blankBeforePercent` has it. */
export function percentSign(hass: HomeAssistant | undefined): string {
    return ["cs", "de", "fi", "fr", "sk", "sv"].includes(languageOf(hass)) ? " %" : "%";
}

/** The zone the user has chosen, the server's or the browser's own. */
function timeZone(hass: HomeAssistant | undefined): string | undefined {
    return hass?.locale?.time_zone === "server" ? hass.config?.time_zone : undefined;
}

function formatTime(hass: HomeAssistant | undefined, at: number, kind: string, options: Intl.DateTimeFormatOptions): string {
    const language = languageOf(hass);
    const zone = timeZone(hass);
    return once(`${language}|${zone}|${kind}`, () => new Intl.DateTimeFormat(language, { ...options, timeZone: zone })).format(at);
}

const DAY: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "numeric" };

export function formatDay(hass: HomeAssistant | undefined, at: number): string {
    return formatTime(hass, at, "day", DAY);
}

/** A day and a time, on the clock the user has chosen. */
export function formatMoment(hass: HomeAssistant | undefined, at: number): string {
    const clock = hass?.locale?.time_format;
    const hour12 = clock === "12" ? true : clock === "24" ? false : undefined;
    return formatTime(hass, at, `moment|${clock}`, { ...DAY, hour: "numeric", minute: "2-digit", hour12 });
}

const QUARTER = 900_000;

/** The midnights between two times, in the user's zone. They fall on whole quarters in every zone Home Assistant has. */
export function dayStarts(hass: HomeAssistant | undefined, start: number, end: number): number[] {
    const zone = timeZone(hass);
    const date = once(
        `date|${zone}`,
        () => new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: zone }),
    );
    const starts: number[] = [];
    let previous = date.format(start);
    for (let at = Math.ceil(start / QUARTER) * QUARTER; at <= end; at += QUARTER) {
        const today = date.format(at);
        if (today !== previous) {
            starts.push(at);
            previous = today;
        }
    }
    return starts;
}
