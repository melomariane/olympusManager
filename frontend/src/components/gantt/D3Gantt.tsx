"use client";

import * as React from "react";
import * as d3 from "d3";

export type GanttTask = {
  id: string;
  projectId: string;
  name: string;
  startDate: Date;
  endDate: Date;
  percentDone?: number;
};

type Props = {
  tasks: GanttTask[];
  className?: string;
  /** Height of the SVG area in px. If omitted, fills container height. */
  height?: number;
  /** Left panel width (task list) */
  listWidth?: number;
  rowHeight?: number;
  /** Padding inside SVG */
  padding?: { top: number; right: number; bottom: number; left: number };
};

function startOfWeek(date: Date) {
  // Monday-based week
  const d = new Date(date);
  const day = (d.getDay() + 6) % 7; // 0=Mon..6=Sun
  d.setDate(d.getDate() - day);
  d.setHours(0, 0, 0, 0);
  return d;
}

function endOfWeek(date: Date) {
  const s = startOfWeek(date);
  const e = new Date(s);
  e.setDate(e.getDate() + 6);
  e.setHours(23, 59, 59, 999);
  return e;
}

export function D3Gantt({
  tasks,
  className,
  height,
  listWidth = 360,
  rowHeight = 34,
  padding = { top: 42, right: 16, bottom: 24, left: 16 },
}: Props) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [size, setSize] = React.useState<{ width: number; height: number }>({
    width: 800,
    height: 600,
  });

  React.useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      setSize((prev) => {
        const nextHeight = height ?? rect.height;
        const next = { width: rect.width, height: nextHeight };
        return prev.width === next.width && prev.height === next.height
          ? prev
          : next;
      });
    });

    ro.observe(el);
    return () => ro.disconnect();
  }, [height]);

  const grouped = React.useMemo(() => {
    const byProject = d3.group(tasks, (t) => t.projectId);
    return Array.from(byProject.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([projectId, items]) => {
        const sorted = [...items].sort(
          (x, y) => x.startDate.getTime() - y.startDate.getTime(),
        );
        return { projectId, tasks: sorted };
      });
  }, [tasks]);

  const rows = React.useMemo(() => {
    const out: Array<
      | { type: "project"; id: string; label: string }
      | { type: "task"; id: string; task: GanttTask }
    > = [];

    for (const g of grouped) {
      out.push({ type: "project", id: g.projectId, label: g.projectId });
      for (const t of g.tasks) out.push({ type: "task", id: t.id, task: t });
    }
    return out;
  }, [grouped]);

  const domain = React.useMemo(() => {
    if (!tasks.length) {
      const now = new Date();
      return { start: startOfWeek(now), end: endOfWeek(now) };
    }

    const minStart = d3.min(tasks, (t) => t.startDate.getTime())!;
    const maxEnd = d3.max(tasks, (t) => t.endDate.getTime())!;
    const start = startOfWeek(new Date(minStart));
    const end = endOfWeek(new Date(maxEnd));
    return { start, end };
  }, [tasks]);

  const w = Math.max(0, size.width);
  const h = Math.max(0, size.height || 0);

  const totalHeight = padding.top + rows.length * rowHeight + padding.bottom;
  const svgHeight = height ?? Math.max(h, totalHeight);

  const timelineX0 = padding.left + listWidth;
  const timelineX1 = Math.max(timelineX0 + 240, w - padding.right);
  const timelineWidth = Math.max(0, timelineX1 - timelineX0);

  const x = React.useMemo(() => {
    return d3
      .scaleTime()
      .domain([domain.start, domain.end])
      .range([timelineX0, timelineX1]);
  }, [domain.end, domain.start, timelineX0, timelineX1]);

  const weekTicks = React.useMemo(() => {
    const ticks = d3.timeMonday.every(1)?.range(domain.start, domain.end) ?? [];
    // Ensure last week label is shown
    if (ticks.length === 0 || ticks[ticks.length - 1] < domain.end) {
      ticks.push(startOfWeek(domain.end));
    }
    return ticks;
  }, [domain.end, domain.start]);

  const headerHeight = padding.top;

  return (
    <div ref={containerRef} className={className} style={{ height: "100%" }}>
      <svg width={w} height={svgHeight} style={{ display: "block" }}>
        {/* background */}
        <rect x={0} y={0} width={w} height={svgHeight} fill="#fff" />

        {/* vertical divider */}
        <line
          x1={timelineX0 - 1}
          x2={timelineX0 - 1}
          y1={0}
          y2={svgHeight}
          stroke="#e5e7eb"
        />

        {/* header background */}
        <rect
          x={0}
          y={0}
          width={w}
          height={headerHeight}
          fill="#f9fafb"
          stroke="#e5e7eb"
        />

        {/* list headers */}
        <text
          x={padding.left}
          y={26}
          fontSize={12}
          fontWeight={600}
          fill="#374151"
        >
          Atividade
        </text>

        {/* week grid + labels */}
        {weekTicks.map((d, i) => {
          const x0 = x(d);
          const xNext =
            i + 1 < weekTicks.length ? x(weekTicks[i + 1]) : x(domain.end);
          const width = Math.max(0, xNext - x0);
          const label = d3.timeFormat("%d %b")(d);

          return (
            <g key={d.toISOString()}>
              <rect
                x={x0}
                y={0}
                width={width}
                height={headerHeight}
                fill="transparent"
              />
              <line x1={x0} x2={x0} y1={0} y2={svgHeight} stroke="#f1f5f9" />
              <text
                x={x0 + 6}
                y={24}
                fontSize={11}
                fill="#374151"
                style={{ userSelect: "none" }}
              >
                {label}
              </text>
            </g>
          );
        })}
        {/* right edge grid line */}
        <line
          x1={timelineX1}
          x2={timelineX1}
          y1={0}
          y2={svgHeight}
          stroke="#f1f5f9"
        />

        {/* rows */}
        {rows.map((row, idx) => {
          const y0 = padding.top + idx * rowHeight;
          const isEven = idx % 2 === 0;

          return (
            <g key={row.id}>
              <rect
                x={0}
                y={y0}
                width={w}
                height={rowHeight}
                fill={isEven ? "#ffffff" : "#fcfcfd"}
              />
              <line
                x1={0}
                x2={w}
                y1={y0 + rowHeight}
                y2={y0 + rowHeight}
                stroke="#f3f4f6"
              />

              {row.type === "project" ? (
                <>
                  <text
                    x={padding.left}
                    y={y0 + rowHeight / 2 + 4}
                    fontSize={12}
                    fontWeight={600}
                    fill="#111827"
                  >
                    {row.label}
                  </text>
                </>
              ) : (
                <>
                  {/* task label */}
                  <text
                    x={padding.left + 18}
                    y={y0 + rowHeight / 2 + 4}
                    fontSize={12}
                    fill="#374151"
                  >
                    {row.task.name}
                  </text>

                  {/* task bar */}
                  {(() => {
                    const t = row.task;
                    const x0 = x(t.startDate);
                    const x1 = x(t.endDate);
                    const barY = y0 + 8;
                    const barH = rowHeight - 16;
                    const barW = Math.max(2, x1 - x0);
                    const done = Math.max(0, Math.min(100, t.percentDone ?? 0));

                    return (
                      <g>
                        <rect
                          x={x0}
                          y={barY}
                          width={barW}
                          height={barH}
                          rx={6}
                          fill="#dbeafe"
                          stroke="#93c5fd"
                        />
                        <rect
                          x={x0}
                          y={barY}
                          width={(barW * done) / 100}
                          height={barH}
                          rx={6}
                          fill="#3b82f6"
                          opacity={0.85}
                        />
                        <text
                          x={x0 + Math.min(barW - 6, 8)}
                          y={barY + barH / 2 + 4}
                          fontSize={11}
                          fill="#111827"
                          opacity={done >= 35 ? 0.9 : 0.0}
                        >
                          {done}%
                        </text>
                      </g>
                    );
                  })()}
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

