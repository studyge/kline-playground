export type Tool = "none" | "horizontal-line";

export interface HorizontalLine {
      id: string;
        price: number;
          selected: boolean;
}

export interface DrawingState {
      activeTool: Tool;
        horizontalLines: HorizontalLine[];
}
