"use client";

import dynamic from "next/dynamic";
import type { EChartsOption } from "echarts";

const ReactECharts = dynamic(() => import("echarts-for-react"), {
  ssr: false,
});

type ChartCardProps = {
  title: string;
  subtitle: string;
  note?: string;
  option: EChartsOption;
  height: string;
};

export function ChartCard({ title, subtitle, note, option, height }: ChartCardProps) {
  return (
    <section className="chart-shell">
      <header className="chart-header">
        <div className="chart-label">Visualizacion</div>
        <h2 className="chart-title">{title}</h2>
        <p className="chart-subtitle">{subtitle}</p>
      </header>

      <div className="chart-frame" style={{ height }}>
        <ReactECharts
          option={option}
          style={{ height: "100%", width: "100%" }}
          opts={{ renderer: "svg" }}
        />
      </div>

      {note ? <p className="chart-note">Nota: {note}</p> : null}
    </section>
  );
}