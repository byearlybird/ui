import { DownloadSimpleIcon } from "@phosphor-icons/react";
import {
  Button,
  Card,
  CardContent,
  LineChart,
  SegmentedControl,
  SegmentedControlItem,
  Stat,
} from "@byearlybird/ui";
import { useState } from "react";

import { Avatar } from "./avatar";
import { CardHeading } from "./card-heading";
import { PaymentsTable } from "./payments-table";

type Period = "week" | "month";

interface PeriodReport {
  stats: { label: string; value: string; detail: string }[];
  revenueThousands: number[];
  startLabel: string;
  endLabel: string;
}

const reports: Record<Period, PeriodReport> = {
  week: {
    stats: [
      { label: "Revenue", value: "$61.4k", detail: "▲ 6.2% vs last week" },
      { label: "New customers", value: "182", detail: "▲ 12 vs last week" },
      { label: "Active accounts", value: "4,573", detail: "▲ 1.1%" },
      { label: "Churn", value: "0.6%", detail: "▼ 0.1 pts" },
    ],
    revenueThousands: [7.2, 8.1, 7.8, 9.4, 10.2, 8.9, 9.8],
    startLabel: "Jun 24",
    endLabel: "Jun 30",
  },
  month: {
    stats: [
      { label: "Revenue", value: "$248.9k", detail: "▲ 12.5% vs last month" },
      { label: "New customers", value: "734", detail: "▲ 58 vs last month" },
      { label: "Active accounts", value: "4,573", detail: "▲ 4.8%" },
      { label: "Churn", value: "2.3%", detail: "▼ 0.4 pts" },
    ],
    revenueThousands: [
      6.1, 6.8, 7.4, 6.9, 5.2, 4.8, 7.1, 7.9, 8.3, 8.0, 7.6, 5.9, 5.4, 8.2, 8.8,
      9.1, 9.6, 9.2, 6.6, 6.2, 9.0, 9.7, 10.4, 7.2, 8.1, 7.8, 9.4, 10.2, 8.9,
      9.8,
    ],
    startLabel: "Jun 1",
    endLabel: "Jun 30",
  },
};

const signUps = [
  { name: "Olive Martin", plan: "Pro", joined: "2 min ago" },
  { name: "Jackson Finch", plan: "Starter", joined: "1 hr ago" },
  { name: "Isla Heron", plan: "Pro", joined: "3 hr ago" },
  { name: "Will Swift", plan: "Starter", joined: "Yesterday" },
  { name: "Sofia Lark", plan: "Pro", joined: "Yesterday" },
];

export function Dashboard() {
  const [period, setPeriod] = useState<Period>("month");
  const report = reports[period];

  return (
    <div className="@container flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          aria-label="Period"
          size="sm"
          value={period}
          onValueChange={setPeriod}
        >
          <SegmentedControlItem value="week">Week</SegmentedControlItem>
          <SegmentedControlItem value="month">Month</SegmentedControlItem>
        </SegmentedControl>
        <Button intent="secondary" size="sm">
          <DownloadSimpleIcon />
          Export
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 @3xl:grid-cols-4">
        {report.stats.map((stat) => (
          <Stat key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid items-start gap-4 @3xl:grid-cols-2">
        <Card>
          <CardHeading
            title="Daily revenue"
            description="Thousands of dollars. The band is the target."
          />
          <CardContent>
            <LineChart
              aria-label="Daily revenue in thousands of dollars"
              values={report.revenueThousands}
              min={0}
              max={12}
              ticks={[0, 3, 6, 9, 12]}
              band={[7, 9]}
              startLabel={report.startLabel}
              endLabel={report.endLabel}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeading title="New sign-ups" />
          <CardContent>
            <ul className="flex flex-col gap-4">
              {signUps.map(({ name, plan, joined }) => (
                <li key={name} className="flex items-center gap-3">
                  <Avatar name={name} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-label font-medium text-text">
                      {name}
                    </p>
                    <p className="text-caption">{joined}</p>
                  </div>
                  <span className="text-caption">{plan}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeading title="Recent payments" />
        <CardContent>
          <PaymentsTable />
        </CardContent>
      </Card>
    </div>
  );
}
