"use client";

import { useState } from "react";
import Chart from "@/components/Chart/Chart";
import Toolbar from "@/components/Toolbar/Toolbar";
import { Tool } from "@/drawings/types";

export default function Home() {
      const [activeTool, setActiveTool] = useState<Tool>("none");

        return (
                <main className="min-h-screen bg-black text-white p-6">

                      <h1 className="text-3xl font-bold mb-6">
                              KLine Playground
                                    </h1>

                                          <Toolbar
                                                  activeTool={activeTool}
                                                          onSelectTool={setActiveTool}
                                                                  onClear={() => {
                                                                              console.log("Clear drawings");
                                                                  }}
                                                                        />

                                                                              <Chart activeTool={activeTool} />

                                                                                  </main>
        );
}
