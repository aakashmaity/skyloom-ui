import type { CartesianChartProps } from "skyloom-ui";
import { aggregateRequests, retrievalRows, type AIRequest } from "./ai-data";

function durationBuckets(rows: AIRequest[]) {
  return [["0–2s", 0, 2000], ["2–4s", 2000, 4000], ["4–6s", 4000, 6000], ["6s+", 6000, Infinity]].map(([label, min, max]) => ({ label: String(label), count: rows.filter(row => row.duration >= Number(min) && row.duration < Number(max)).length }));
}

export const chartSamples = {
  "ai-token-usage": (rows) => ({
    title: "Token usage",
    description: "Synthetic daily totals. Cached input is a subset of input, shown separately without double-counting.",
    kind: "area",
    stacked: true,
    unit: "tokens",
    data: aggregateRequests(rows),
    series: [{ key: "uncached", label: "Uncached input", color: "chart-1" }, { key: "cached", label: "Cached input", color: "chart-2" }, { key: "output", label: "Output", color: "chart-3" }],
  }),
  "ai-latency": (rows) => ({
    title: "Response latency",
    description: "Synthetic successful requests. Nearest-rank p50/p95 duration and median time to first token.",
    unit: "seconds",
    data: aggregateRequests(rows),
    series: [{ key: "p50", label: "Duration p50", color: "chart-1" }, { key: "p95", label: "Duration p95", color: "chart-2" }, { key: "ttft", label: "TTFT p50", color: "chart-3" }],
  }),
  "ai-errors": (rows) => ({
    title: "Request error rate",
    description: "Errors divided by all requests in each day. Synthetic data; 0–100% scale.",
    unit: "%",
    domain: [0, 100],
    data: aggregateRequests(rows),
    series: [{ key: "errors", label: "Error rate", color: "chart-5" }],
  }),
  "ai-throughput": (rows) => ({
    title: "Generation throughput",
    description: "Mean per-request output tokens / time after first token, successful synthetic requests only.",
    unit: "tokens/s",
    data: aggregateRequests(rows),
    series: [{ key: "throughput", label: "Output speed", color: "chart-2" }],
  }),
  "ai-distribution": (rows) => ({
    kind: "bar",
    title: "Latency distribution",
    description: "All synthetic attempts, including errors. Lower-inclusive, upper-exclusive duration buckets.",
    unit: "requests",
    data: durationBuckets(rows),
    series: [{ key: "count", label: "Attempts", color: "chart-2" }],
  }),
  "ai-retrieval": () => ({
    title: "Retrieval quality",
    description: "Synthetic fixed RAG benchmark v1, 200 cases. Mean normalized metrics shown as percentages.",
    kind: "bar",
    unit: "%",
    domain: [0, 100],
    data: retrievalRows,
    series: [{ key: "precision", label: "Context precision", color: "chart-1" }, { key: "recall", label: "Context recall", color: "chart-2" }, { key: "faithfulness", label: "Faithfulness", color: "chart-3" }],
  }),
  "ai-agents": () => ({
    title: "Agent completion stages",
    description: "Synthetic cohort of 100 runs. Each later stage is a subset of the previous stage; counts are not independent tool calls.",
    kind: "bar",
    unit: "runs",
    data: [{ label: "Started", count: 100 }, { label: "Planned", count: 94 }, { label: "Tool OK", count: 87 }, { label: "Complete", count: 79 }],
    series: [{ key: "count", label: "Runs reaching stage", color: "chart-1" }],
  }),
} satisfies Record<string, (rows: AIRequest[]) => CartesianChartProps>;
