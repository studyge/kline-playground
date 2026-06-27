"use client";

import { Tool } from "@/drawings/types";

interface ToolbarProps {
      activeTool: Tool;
        onSelectTool: (tool: Tool) => void;
          onClear: () => void;
}

export default function Toolbar({
      activeTool,
        onSelectTool,
          onClear,
}: ToolbarProps) {
      return (
            <div className="flex items-center gap-3 mb-4 p-3 bg-zinc-900 rounded-lg border border-zinc-700">

                  <button
                          onClick={() => onSelectTool("horizontal-line")}
                                  className={`px-4 py-2 rounded ${
                                              activeTool === "horizontal-line"
                                                          ? "bg-blue-600"
                                                                      : "bg-zinc-700 hover:bg-zinc-600"
                                  }`}
                                        >
                                                Horizontal Line
                                                      </button>

                                                            <button
                                                                    onClick={() => onSelectTool("none")}
                                                                            className="px-4 py-2 rounded bg-zinc-700 hover:bg-zinc-600"
                                                                                  >
                                                                                          Cursor
                                                                                                </button>

                                                                                                      <button
                                                                                                              onClick={onClear}
                                                                                                                      className="ml-auto px-4 py-2 rounded bg-red-600 hover:bg-red-700"
                                                                                                                            >
                                                                                                                                    Clear
                                                                                                                                          </button>

                                                                                                                                                <span className="text-sm text-zinc-400">
                                                                                                                                                        Active Tool: <strong>{activeTool}</strong>
                                                                                                                                                              </span>

                                                                                                                                                                  </div>
      );
}
