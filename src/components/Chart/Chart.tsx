"use client";

import { useEffect, useRef } from "react";
import { init } from "klinecharts";
import { generateOHLC } from "@/lib/generateOHLC";
import { Tool } from "@/drawings/types";

interface ChartProps {
      activeTool: Tool;
}

export default function Chart({ activeTool }: ChartProps) {
      const chartRef = useRef<HTMLDivElement>(null);

        useEffect(() => {
                if (!chartRef.current) return;

                    console.log("Current Tool:", activeTool);

                    const chart = init(chartRef.current);

                        const data = generateOHLC(10000).map((c) => ({
                                  timestamp: c.timestamp,
                                        open: c.open,
                                              high: c.high,
                                                    low: c.low,
                                                          close: c.close,
                                                                volume: c.volume,
                        }));

                            chart.applyNewData(data);

                                return () => {};
        }, [activeTool]);

          return (
                <>
                      <div className="mb-2 text-sm text-zinc-400">
                              Tool: {activeTool}
                                    </div>
                <div
                      ref={chartRef}
                            className="w-full h-[700px] rounded-lg border border-zinc-700"
                                />
                </>
          );
}
