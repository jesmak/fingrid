import { css } from "lit";

import { lookDialog, lookHeader, lookLine, lookMessage, lookPlot, lookTip } from "./look";
import { BORDER_ROW, MAP } from "./size";

export const styles = [
    lookHeader,
    lookPlot,
    lookTip,
    lookLine,
    lookDialog,
    lookMessage,
    css`
        :host {
            display: block;
        }

        ha-card {
            --import: var(--fingrid-import-color, #cf4a8c);
            --export: var(--fingrid-export-color, #12998a);
            /* ha-card's own transition covers every property, so a change in the card's height would slide. */
            transition: none;
            box-sizing: border-box;
            overflow: hidden;
            container: fingrid / inline-size;
        }
        ha-card.dark {
            --import: var(--fingrid-import-color, #f07fb4);
            --export: var(--fingrid-export-color, #2fc4b2);
        }

        /* The parts' heights and gaps are what size.ts adds up. What the rows leave over goes to the parts that grow, and
           with none of them evenly above and below the parts. */
        .card {
            --pad: 16px;
            box-sizing: border-box;
            height: 100%;
            padding: var(--pad);
            display: flex;
            flex-direction: column;
            justify-content: center;
        }
        .card > * {
            flex: none;
            min-width: 0;
        }
        .card:not(.charted) > .overview,
        .card:not(.charted) > .borders {
            flex: 1 0 auto;
        }

        .cut {
            min-width: 0;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        .ok {
            --tone: var(--success-color, #43a047);
        }
        .warning {
            --tone: var(--warning-color, #ffa600);
        }
        .error {
            --tone: var(--error-color, #db4437);
        }
        .info {
            --tone: var(--info-color, #039be5);
        }
        .none {
            --tone: var(--secondary-text-color);
        }

        button {
            font: inherit;
            color: inherit;
            background: none;
            border: 0;
            padding: 0;
            margin: 0;
            cursor: pointer;
        }

        [role="button"] {
            cursor: pointer;
        }

        button:focus-visible,
        [role="button"]:focus-visible,
        .plot:focus-visible {
            outline: 2px solid var(--primary-color);
            outline-offset: 1px;
        }

        /* ---- The header ---- */

        .look-disc {
            --look-state: var(--tone);
        }
        .pill {
            flex: none;
            display: flex;
            align-items: center;
            gap: 4px;
            box-sizing: border-box;
            height: 26px;
            padding: 0 10px 0 8px;
            border: 1px solid transparent;
            border-radius: 999px;
            font-size: 12px;
            line-height: 18px;
            white-space: nowrap;
            background: color-mix(in srgb, var(--tone) 15%, transparent);
            --mdc-icon-size: 16px;
        }
        .pill ha-icon {
            display: flex;
            color: var(--tone);
        }

        .close {
            flex: none;
            display: grid;
            place-items: center;
            width: 40px;
            height: 40px;
            margin: -4px -8px -4px 0;
            border-radius: 50%;
            color: var(--secondary-text-color);
            --mdc-icon-size: 20px;
            line-height: 0;
        }

        /* ---- The map and the totals ---- */

        .overview {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 16px;
        }
        .totals {
            align-self: stretch;
            flex: 1 1 0;
            min-width: 0;
            display: grid;
            grid-auto-flow: column;
            grid-auto-columns: minmax(0, 1fr);
            gap: 8px;
        }
        /* Beside the map the tiles are a column at the card's right edge, no wider than they need to be. */
        .mapped .totals {
            max-width: 173px;
            margin-inline-start: auto;
            grid-auto-flow: row;
            grid-auto-rows: minmax(0, 1fr);
        }
        .tile {
            box-sizing: border-box;
            min-width: 0;
            /* The value in the middle, with the name from where it starts. */
            display: grid;
            grid-template-columns: fit-content(100%);
            place-content: center;
            padding: 8px 10px;
            border-radius: 12px;
            background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
        }
        .tile-name {
            font-size: 12px;
            line-height: 16px;
            color: var(--secondary-text-color);
        }
        .tile-value {
            font-size: 24px;
            line-height: 30px;
        }
        .unit {
            font-size: 13px;
            /* A smaller font on the line would otherwise make the line taller. */
            line-height: 0;
            color: var(--secondary-text-color);
        }

        .map {
            position: relative;
            flex: none;
            width: ${MAP.width}px;
            height: ${MAP.height}px;
        }
        .map svg {
            display: block;
        }
        .land {
            fill: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
            stroke: color-mix(in srgb, var(--primary-text-color) 30%, transparent);
            stroke-width: 0.8;
        }
        .import {
            stroke: var(--import);
            fill: var(--import);
            color: var(--import);
        }
        .export {
            stroke: var(--export);
            fill: var(--export);
            color: var(--export);
        }
        .still {
            stroke: var(--disabled-text-color, #8f8f8f);
            color: var(--disabled-text-color, #8f8f8f);
        }
        .map path {
            stroke: none;
        }
        .place {
            position: absolute;
            /* Its place is its text's, which the lit area reaches past. */
            margin: -2px -4px;
        }
        .place.end {
            transform: translateX(-100%);
            margin-inline: 4px;
        }
        .place.middle {
            transform: translateX(-50%);
            margin-inline: 0;
        }
        .flow {
            display: flex;
            flex-direction: column;
            padding: 2px 4px;
            border-radius: 6px;
            font-size: 11px;
            line-height: 12px;
            white-space: nowrap;
            color: var(--secondary-text-color);
        }
        .flow b {
            font-size: 13px;
            font-weight: 600;
            color: var(--primary-text-color);
        }
        .end .flow {
            text-align: end;
        }
        .middle .flow {
            text-align: center;
        }

        /* ---- The flows as a list ---- */

        .borders {
            display: flex;
            flex-direction: column;
        }
        .border {
            position: relative;
            box-sizing: border-box;
            flex: 1 0 ${BORDER_ROW}px;
            max-height: ${BORDER_ROW + 12}px;
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
            line-height: 20px;
            white-space: nowrap;
            --mdc-icon-size: 18px;
        }
        .border + .border {
            border-top: 1px solid var(--divider-color);
        }
        .border ha-icon {
            display: flex;
            stroke: none;
        }
        /* The lit area, 4 px past the row's texts and 2 px off the rules. */
        .border::after {
            content: "";
            position: absolute;
            inset: 2px -4px;
            border-radius: 8px;
            pointer-events: none;
        }
        .border:focus-visible {
            outline: none;
        }
        .border:focus-visible::after {
            outline: 2px solid var(--primary-color);
        }

        /* ---- The production by type and the details ---- */

        .bar {
            display: flex;
            height: 14px;
            border-radius: 7px;
            overflow: hidden;
            background: color-mix(in srgb, var(--secondary-text-color) 14%, transparent);
        }
        .bar span {
            flex-basis: 0;
            transition: flex-grow 0.6s ease-out;
        }
        .kinds,
        .details {
            display: grid;
            /* Equal, unless a name in one needs more than its half. */
            grid-template-columns: repeat(2, minmax(max-content, 1fr));
            grid-auto-flow: column;
            column-gap: 24px;
            font-size: 12px;
        }
        .kinds {
            margin-top: 6px;
            grid-template-rows: repeat(3, 20px);
        }
        .details {
            grid-template-rows: repeat(2, 24px);
        }
        .cell {
            display: flex;
            align-items: center;
            gap: 6px;
            min-width: 0;
            margin: 0 -4px;
            padding: 0 4px;
            border-radius: 6px;
            white-space: nowrap;
        }
        .cell:focus-visible {
            outline-offset: -2px;
        }
        .name {
            flex: 1 1 auto;
        }
        .cell .name {
            color: var(--secondary-text-color);
        }
        .swatch {
            flex: none;
            display: inline-block;
            width: 9px;
            height: 9px;
            border-radius: 2px;
        }

        /* ---- The forecasts ---- */

        .card > .chart {
            position: relative;
            flex: 1 0 calc(var(--chart-rows) * 64px);
            display: flex;
            flex-direction: column;
        }
        .plot {
            flex: 1 1 0;
            min-height: 0;
            cursor: crosshair;
            /* A finger drawn sideways moves along the chart, up and down it still scrolls the page. */
            touch-action: pan-y;
        }
        .plot svg {
            position: absolute;
            inset: 0;
            display: block;
            width: 100%;
            height: 100%;
        }
        .grid {
            stroke: color-mix(in srgb, var(--secondary-text-color) 14%, transparent);
            vector-effect: non-scaling-stroke;
        }
        .series {
            fill: none;
            stroke-width: 2;
            stroke-linejoin: round;
            vector-effect: non-scaling-stroke;
        }
        .plot .top {
            left: 3px;
            top: 3px;
        }
        .plot .half {
            left: 3px;
            top: calc(50% + 2px);
        }
        .plot .look-legend {
            top: 3px;
            right: 3px;
        }
        .look-legend > span {
            display: flex;
            align-items: center;
            gap: 4px;
        }
        .cursor {
            position: absolute;
            top: 0;
            bottom: 0;
            width: 1px;
            background: var(--secondary-text-color);
            opacity: 0.6;
            pointer-events: none;
        }
        .axis {
            flex: none;
            position: relative;
            height: 18px;
            font-size: 10.5px;
            line-height: 18px;
            color: var(--secondary-text-color);
        }
        .axis span {
            position: absolute;
            padding-inline-start: 4px;
            white-space: nowrap;
        }
        .look-tip b {
            font-weight: 600;
        }
        .look-tip > span {
            display: flex;
            justify-content: space-between;
            gap: 12px;
        }
        .look-tip .swatch {
            margin-inline-end: 5px;
        }

        /* ---- The line and the whole card over it ---- */

        .look-line:focus-visible {
            outline-offset: -2px;
            border-radius: var(--ha-card-border-radius, 12px);
        }
        /* Only a second problem has a colour here, set on its own part. */
        .look-line-rest {
            --tone: var(--secondary-text-color);
        }
        .look-line-rest ha-icon {
            color: var(--tone);
        }

        /* As wide as the card and as high as the window lets it be. */
        .look-dialog {
            padding: 0;
            max-height: calc(100dvh - 16px);
            overflow: auto;
        }
        .look-dialog > * {
            flex: none;
            width: 100%;
        }
        /* The dialog is its card's frame. Set on the card, as the dialog's own background reads the same variable. */
        :host([in-dialog]) ha-card {
            --ha-card-border-width: 0;
            --ha-card-box-shadow: none;
            --ha-card-background: transparent;
        }

        /* ---- Narrower cards. A container query measures the card inside its border. ---- */

        /* Under 450 px a second problem is its icon alone, as two don't fit beside the title. */
        @container fingrid (max-width: 447px) {
            .pill ~ .pill {
                width: 24px;
                height: 24px;
                padding: 0;
                justify-content: center;
            }
            .pill ~ .pill span {
                display: none;
            }
            /* Three side by side. */
            .overview:not(.mapped) .tile-value {
                font-size: 20px;
            }
        }
        /* Under 400 px. */
        @container fingrid (max-width: 397px) {
            .card {
                --pad: 12px;
            }
            .overview {
                gap: 10px;
            }
            .tile {
                padding: 8px;
            }
            .tile-value,
            .overview:not(.mapped) .tile-value {
                font-size: 16px;
            }
            .unit {
                font-size: 10.5px;
            }
            .kinds,
            .details {
                column-gap: 14px;
            }
        }
        /* Under 320 px two columns don't fit their texts, and the names give way. */
        @container fingrid (max-width: 317px) {
            .kinds,
            .details {
                grid-template-columns: repeat(2, minmax(0, 1fr));
                column-gap: 10px;
            }
        }

        @media (hover: hover) {
            .close:hover {
                color: var(--primary-text-color);
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
            .pill[role="button"]:hover {
                border-color: var(--secondary-text-color);
            }
            .tile[role="button"]:hover,
            .flow[role="button"]:hover,
            .cell[role="button"]:hover,
            .border[role="button"]:hover::after,
            .look-line[role="button"]:hover {
                background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .bar span {
                transition: none;
            }
        }
    `,
];
