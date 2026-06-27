import { Candle } from "@/types/candle";

export function generateOHLC(count: number): Candle[] {
      const data: Candle[] = [];

        let price = 100;

          const start = Date.now() - count * 60 * 1000;

            for (let i = 0; i < count; i++) {
                    const open = price;

                        const move = (Math.random() - 0.5) * 3;

                            const close = open + move;

                                const high = Math.max(open, close) + Math.random() * 2;

                                    const low = Math.min(open, close) - Math.random() * 2;

                                        const volume = Math.floor(
                                                  1000 + Math.random() * 9000
                                        );

                                            data.push({
                                                      timestamp: start + i * 60000,
                                                            open,
                                                                  high,
                                                                        low,
                                                                              close,
                                                                                    volume,
                                            });

                                                price = close;
            }

              return data;
}
