import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Activity, AlertCircle, Award, Target, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useEDAStats, useFeatureImportance } from "../hooks/useQueries";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const CHART_COLORS = [
  "oklch(0.55 0.18 220)",
  "oklch(0.62 0.15 190)",
  "oklch(0.48 0.14 260)",
  "oklch(0.65 0.20 200)",
  "oklch(0.50 0.16 240)",
  "oklch(0.70 0.15 175)",
  "oklch(0.45 0.13 270)",
  "oklch(0.60 0.17 205)",
  "oklch(0.53 0.19 215)",
  "oklch(0.67 0.14 185)",
];

const FEATURE_COLORS = [
  "oklch(0.55 0.18 220)",
  "oklch(0.62 0.15 190)",
  "oklch(0.72 0.19 75)",
  "oklch(0.48 0.14 260)",
  "oklch(0.68 0.22 32)",
];

interface MetricCardProps {
  label: string;
  value: string;
  unit?: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  delay?: number;
}

function MetricCard({
  label,
  value,
  unit,
  icon: Icon,
  description,
  delay = 0,
}: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <Card className="stat-card-glow border border-border bg-card h-full">
        <CardContent className="pt-6 pb-5 px-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Icon className="w-5 h-5 text-primary" />
            </div>
          </div>
          <div className="flex items-end gap-1.5 mb-1.5">
            <span className="font-display text-3xl font-bold text-foreground leading-none">
              {value}
            </span>
            {unit && (
              <span className="text-muted-foreground text-sm font-medium mb-0.5">
                {unit}
              </span>
            )}
          </div>
          <p className="font-semibold text-sm text-foreground">{label}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string }>;
  label?: string;
}

function CustomBarTooltip({ active, payload, label }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-border rounded-lg px-3 py-2.5 shadow-lg text-sm">
        <p className="font-semibold text-foreground mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.name} className="text-muted-foreground">
            Avg:{" "}
            <span className="font-medium text-foreground">{p.value} days</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
}

function LoadingSkeleton() {
  return (
    <div data-ocid="analytics.loading_state" className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="border border-border">
            <CardContent className="pt-6 pb-5 px-5">
              <Skeleton className="w-10 h-10 rounded-xl mb-3" />
              <Skeleton className="h-8 w-24 mb-2" />
              <Skeleton className="h-4 w-32 mb-1" />
              <Skeleton className="h-3 w-40" />
            </CardContent>
          </Card>
        ))}
      </div>
      {[1, 2].map((i) => (
        <Card key={i} className="border border-border">
          <CardHeader>
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-3 w-64 mt-1" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-64 w-full rounded-lg" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function AnalyticsTab() {
  const edaQuery = useEDAStats();
  const featureQuery = useFeatureImportance();

  const isLoading = edaQuery.isLoading || featureQuery.isLoading;
  const isError = edaQuery.isError || featureQuery.isError;

  if (isLoading) return <LoadingSkeleton />;

  if (isError) {
    return (
      <Alert variant="destructive" data-ocid="analytics.error_state">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Failed to Load Analytics</AlertTitle>
        <AlertDescription>
          Unable to fetch analytics data. Please refresh and try again.
        </AlertDescription>
      </Alert>
    );
  }

  const stats = edaQuery.data;
  const features = featureQuery.data ?? [];

  if (!stats) return null;

  const [mae, rmse, r2] = stats.modelMetrics;

  // Prepare chart data
  const visaTypeData = (stats.avgByVisaType ?? []).map(
    ([type, avg, count]) => ({
      name: type,
      days: Number(avg),
      count: Number(count),
    }),
  );

  const monthData = (stats.avgByMonth ?? []).map(([month, avg]) => ({
    month: MONTH_NAMES[Number(month) - 1] ?? `M${month}`,
    days: Number(avg),
  }));

  const countryData = [...(stats.avgByCountry ?? [])]
    .map(([country, avg]) => ({ name: country, days: Number(avg) }))
    .sort((a, b) => b.days - a.days)
    .slice(0, 10);

  const featureData = [...features]
    .map((f) => ({ name: f.feature, value: Number(f.importancePercent) }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="space-y-6">
      {/* Model Performance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          label="Mean Absolute Error"
          value={mae.toFixed(1)}
          unit="days"
          icon={Target}
          description="Average prediction error in days"
          delay={0}
        />
        <MetricCard
          label="Root Mean Square Error"
          value={rmse.toFixed(1)}
          unit="days"
          icon={Activity}
          description="Weighted prediction deviation"
          delay={0.08}
        />
        <MetricCard
          label="R² Score"
          value={`${(r2 * 100).toFixed(1)}%`}
          icon={Award}
          description="Model explanatory power"
          delay={0.16}
        />
      </div>

      {/* Charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Processing Time by Visa Type */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border border-border card-elevated">
            <CardHeader className="pb-4">
              <CardTitle className="font-display text-base font-semibold text-foreground flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                Processing Time by Visa Type
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                Average processing days across visa categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart
                  data={visaTypeData}
                  margin={{ top: 4, right: 4, bottom: 4, left: -10 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.88 0.018 240)"
                    strokeOpacity={0.6}
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fill: "oklch(0.52 0.03 245)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "oklch(0.52 0.03 245)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        const item = payload[0]?.payload as {
                          name: string;
                          days: number;
                          count: number;
                        };
                        return (
                          <div className="bg-popover border border-border rounded-lg px-3 py-2.5 shadow-lg text-sm">
                            <p className="font-semibold text-foreground mb-1">
                              {label}
                            </p>
                            <p className="text-muted-foreground">
                              Avg:{" "}
                              <span className="font-medium text-foreground">
                                {item.days} days
                              </span>
                            </p>
                            <p className="text-muted-foreground">
                              Records:{" "}
                              <span className="font-medium text-foreground">
                                {item.count}
                              </span>
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="days" radius={[4, 4, 0, 0]}>
                    {visaTypeData.map((entry, idx) => (
                      <Cell
                        key={entry.name}
                        fill={CHART_COLORS[idx % CHART_COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Seasonal Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
        >
          <Card className="border border-border card-elevated">
            <CardHeader className="pb-4">
              <CardTitle className="font-display text-base font-semibold text-foreground flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary" />
                Seasonal Trends
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                Monthly average processing days — peak seasons visible
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <LineChart
                  data={monthData}
                  margin={{ top: 4, right: 8, bottom: 4, left: -10 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.88 0.018 240)"
                    strokeOpacity={0.6}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fill: "oklch(0.52 0.03 245)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "oklch(0.52 0.03 245)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomBarTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="days"
                    stroke="oklch(0.55 0.18 220)"
                    strokeWidth={2.5}
                    dot={{ fill: "oklch(0.55 0.18 220)", r: 4, strokeWidth: 0 }}
                    activeDot={{
                      r: 6,
                      fill: "oklch(0.55 0.18 220)",
                      strokeWidth: 2,
                      stroke: "white",
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Feature Importance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36 }}
        >
          <Card className="border border-border card-elevated">
            <CardHeader className="pb-4">
              <CardTitle className="font-display text-base font-semibold text-foreground flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                Feature Importance
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                Relative influence of each factor on predictions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer
                width="100%"
                height={featureData.length * 48 + 32}
              >
                <BarChart
                  layout="vertical"
                  data={featureData}
                  margin={{ top: 4, right: 32, bottom: 4, left: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.88 0.018 240)"
                    strokeOpacity={0.6}
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 11, fill: "oklch(0.52 0.03 245)" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fontSize: 11, fill: "oklch(0.52 0.03 245)" }}
                    axisLine={false}
                    tickLine={false}
                    width={100}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-popover border border-border rounded-lg px-3 py-2.5 shadow-lg text-sm">
                            <p className="font-semibold text-foreground mb-1">
                              {label}
                            </p>
                            <p className="text-muted-foreground">
                              Importance:{" "}
                              <span className="font-medium text-foreground">
                                {payload[0]?.value}%
                              </span>
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {featureData.map((entry, idx) => (
                      <Cell
                        key={entry.name}
                        fill={FEATURE_COLORS[idx % FEATURE_COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Processing Time by Country */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.44 }}
        >
          <Card className="border border-border card-elevated">
            <CardHeader className="pb-4">
              <CardTitle className="font-display text-base font-semibold text-foreground flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" />
                Processing Time by Country
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                Top 10 countries by average processing days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart
                  data={countryData}
                  margin={{ top: 4, right: 4, bottom: 4, left: -10 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.88 0.018 240)"
                    strokeOpacity={0.6}
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10, fill: "oklch(0.52 0.03 245)" }}
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                    angle={-30}
                    textAnchor="end"
                    height={48}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "oklch(0.52 0.03 245)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomBarTooltip />} />
                  <Bar dataKey="days" radius={[4, 4, 0, 0]}>
                    {countryData.map((entry, idx) => (
                      <Cell
                        key={entry.name}
                        fill={CHART_COLORS[idx % CHART_COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
