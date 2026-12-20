"use client";
import React from "react";
import { symToStr } from "tsafe/symToStr";
import "@gouvfr/dsfr-chart/ScatterChart/scatter-chart.common";
import "@gouvfr/dsfr-chart/ScatterChart/scatter-chart.css";
import {
    chartWrapper,
    BaseChartProps,
    MultiChartProps,
    IntrinsicGraphType,
    stringifyObjectValue,
    ChartLineProps,
    IntrinsicGraphLineType
} from "./chartWrapper";

declare module "react" {
    namespace JSX {
        interface IntrinsicElements {
            // https://github.com/GouvernementFR/sds-chart/blob/v1.0.0/src/components/ScatterChart.vue#L75
            "scatter-chart": {
                showLine?: string;
            } & IntrinsicGraphType &
                IntrinsicGraphLineType;
        }
    }
}

type ScatterChartBaseProps = {
    x: number[][];
    showLine?: boolean;
} & Omit<MultiChartProps, "x"> &
    ChartLineProps;

export type ScatterChartProps = ScatterChartBaseProps & BaseChartProps;

/** @see <https://skygenesisenterprise.github.io/react-sds/?path=/docs/charts-radarchart> */
export const ScatterChart = chartWrapper(
    (props: ScatterChartBaseProps) => <scatter-chart {...stringifyObjectValue(props)} />,
    "scatter-chart"
);
ScatterChart.displayName = symToStr({ ScatterChart });

export default ScatterChart;
