"use client";
import React from "react";
import { symToStr } from "tsafe/symToStr";
import "@gouvfr/dsfr-chart/PieChart/pie-chart.common";
import "@gouvfr/dsfr-chart/PieChart/pie-chart.css";
import {
    chartWrapper,
    type ChartProps,
    type IntrinsicGraphType,
    type BaseChartProps,
    stringifyObjectValue,
    type ChartColor
} from "./chartWrapper";

declare module "react" {
    namespace JSX {
        interface IntrinsicElements {
            // https://github.com/GouvernementFR/sds-chart/blob/v1.0.0/src/components/PieChart.vue#L59
            "pie-chart": {
                fill?: string;
            } & IntrinsicGraphType;
        }
    }
}

export type PieChartBaseProps = {
    fill?: boolean;
    name?: string[];
    color?: ChartColor[];
} & Omit<ChartProps, "name" | "color">;

export type PieChartProps = PieChartBaseProps & BaseChartProps;

/** @see <https://skygenesisenterprise.github.io/react-sds/?path=/docs/charts-piechart> */
export const PieChart = chartWrapper(
    (props: PieChartBaseProps) => <pie-chart {...stringifyObjectValue(props)} />,
    "pie-chart"
);
PieChart.displayName = symToStr({ PieChart });

export default PieChart;
