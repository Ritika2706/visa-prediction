import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertCircle,
  Briefcase,
  CalendarDays,
  Globe2,
  Loader2,
  MapPin,
  Shield,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { usePredictProcessingTime } from "../hooks/useQueries";

const VISA_TYPES = [
  "Tourist",
  "Student",
  "Work",
  "Family",
  "Business",
  "Transit",
];
const COUNTRIES = [
  "USA",
  "UK",
  "India",
  "China",
  "Germany",
  "France",
  "Brazil",
  "Australia",
  "Canada",
  "Nigeria",
  "Pakistan",
  "Mexico",
];
const OFFICES = [
  "New York",
  "London",
  "Mumbai",
  "Beijing",
  "Berlin",
  "Sydney",
  "Toronto",
  "Lagos",
];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function EstimatorTab() {
  const [visaType, setVisaType] = useState("");
  const [country, setCountry] = useState("");
  const [office, setOffice] = useState("");
  const [month, setMonth] = useState("");

  const mutation = usePredictProcessingTime();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visaType || !country || !office || !month) return;
    const monthIndex = BigInt(MONTHS.indexOf(month) + 1);
    mutation.mutate({ visaType, country, office, submissionMonth: monthIndex });
  };

  const result = mutation.data;
  const isFormComplete = visaType && country && office && month;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="relative rounded-2xl overflow-hidden hero-mesh bg-card border border-border p-8 sm:p-12">
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <Badge
              variant="secondary"
              className="text-xs font-medium px-3 py-1 gap-1.5"
            >
              <TrendingUp className="w-3 h-3" />
              AI-Powered Predictions
            </Badge>
            <Badge
              variant="outline"
              className="text-xs font-medium px-3 py-1 gap-1.5"
            >
              <Shield className="w-3 h-3" />
              Data-Driven Accuracy
            </Badge>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3 leading-tight">
            Predict Your Visa
            <span className="block" style={{ color: "oklch(0.55 0.18 220)" }}>
              Processing Timeline
            </span>
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed max-w-xl">
            Our machine learning model analyzes thousands of historical
            applications to estimate how long your visa processing will take —
            based on visa type, origin country, processing office, and seasonal
            patterns.
          </p>
        </div>
        {/* Decorative geometric element */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden lg:flex items-center justify-center opacity-10">
          <div className="w-64 h-64 rounded-full border-2 border-primary" />
          <div className="absolute w-48 h-48 rounded-full border-2 border-primary/60" />
          <div className="absolute w-32 h-32 rounded-full border border-primary/40 bg-primary/5" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form */}
        <Card className="lg:col-span-2 card-elevated border border-border">
          <CardHeader className="pb-4">
            <CardTitle className="font-display text-lg font-semibold text-foreground">
              Application Details
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Fill in your visa application parameters to get an estimate.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Visa Type */}
              <div className="space-y-1.5">
                <Label className="text-sm font-medium text-foreground flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-muted-foreground" />
                  Visa Type
                </Label>
                <Select value={visaType} onValueChange={setVisaType}>
                  <SelectTrigger
                    data-ocid="estimator.visa_type.select"
                    className="bg-background"
                  >
                    <SelectValue placeholder="Select visa type" />
                  </SelectTrigger>
                  <SelectContent>
                    {VISA_TYPES.map((v) => (
                      <SelectItem key={v} value={v}>
                        {v}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Country */}
              <div className="space-y-1.5">
                <Label className="text-sm font-medium text-foreground flex items-center gap-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-muted-foreground" />
                  Applicant Country
                </Label>
                <Select value={country} onValueChange={setCountry}>
                  <SelectTrigger
                    data-ocid="estimator.country.select"
                    className="bg-background"
                  >
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {COUNTRIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Office */}
              <div className="space-y-1.5">
                <Label className="text-sm font-medium text-foreground flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                  Processing Office
                </Label>
                <Select value={office} onValueChange={setOffice}>
                  <SelectTrigger
                    data-ocid="estimator.office.select"
                    className="bg-background"
                  >
                    <SelectValue placeholder="Select office" />
                  </SelectTrigger>
                  <SelectContent>
                    {OFFICES.map((o) => (
                      <SelectItem key={o} value={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Month */}
              <div className="space-y-1.5">
                <Label className="text-sm font-medium text-foreground flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-muted-foreground" />
                  Submission Month
                </Label>
                <Select value={month} onValueChange={setMonth}>
                  <SelectTrigger
                    data-ocid="estimator.month.select"
                    className="bg-background"
                  >
                    <SelectValue placeholder="Select month" />
                  </SelectTrigger>
                  <SelectContent>
                    {MONTHS.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                data-ocid="estimator.submit_button"
                className="w-full h-11 font-semibold text-sm mt-2"
                disabled={!isFormComplete || mutation.isPending}
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Estimate Processing Time"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Results area */}
        <div className="lg:col-span-3 flex flex-col justify-start">
          <AnimatePresence mode="wait">
            {mutation.isPending && (
              <motion.div
                key="loading"
                data-ocid="estimator.loading_state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center py-16 gap-4"
              >
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-secondary" />
                  <div className="absolute inset-0 w-16 h-16 rounded-full border-4 border-t-primary animate-spin" />
                </div>
                <p className="text-muted-foreground font-medium text-sm">
                  Analyzing your application details...
                </p>
                <p className="text-xs text-muted-foreground/70">
                  Our AI model is processing your request
                </p>
              </motion.div>
            )}

            {mutation.isError && !mutation.isPending && (
              <motion.div
                key="error"
                data-ocid="estimator.error_state"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Prediction Failed</AlertTitle>
                  <AlertDescription>
                    {mutation.error?.message ||
                      "Unable to generate prediction. Please try again."}
                  </AlertDescription>
                </Alert>
              </motion.div>
            )}

            {result && !mutation.isPending && (
              <motion.div
                key="result"
                data-ocid="estimator.success_state"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="space-y-4"
              >
                {/* Main result card */}
                <Card className="card-result border-0 overflow-hidden">
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <p className="text-primary-foreground/70 text-sm font-medium mb-1">
                          Estimated Processing Time
                        </p>
                        <div className="flex items-end gap-3">
                          <span className="font-display text-5xl sm:text-6xl font-bold text-primary-foreground leading-none">
                            {Number(result.minDays)}
                            <span className="text-primary-foreground/60 mx-2">
                              –
                            </span>
                            {Number(result.maxDays)}
                          </span>
                          <span className="text-primary-foreground/80 text-xl font-medium mb-1">
                            days
                          </span>
                        </div>
                      </div>
                      <Badge className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 text-sm px-3 py-1.5 font-semibold">
                        ~{Number(result.estimatedDays)}d
                      </Badge>
                    </div>

                    {/* Confidence */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-primary-foreground/70 font-medium">
                          Prediction Confidence
                        </span>
                        <span className="text-primary-foreground font-bold text-base">
                          {Number(result.confidencePercent)}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-primary-foreground/20 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-primary-foreground"
                          initial={{ width: 0 }}
                          animate={{
                            width: `${Number(result.confidencePercent)}%`,
                          }}
                          transition={{
                            duration: 0.8,
                            delay: 0.2,
                            ease: "easeOut",
                          }}
                        />
                      </div>
                    </div>

                    <p className="mt-4 text-xs text-primary-foreground/50">
                      Based on {visaType} visa applications from {country}{" "}
                      through the {office} office
                    </p>
                  </CardContent>
                </Card>

                {/* Factors card */}
                {result.factors && result.factors.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                  >
                    <Card className="card-elevated border border-border">
                      <CardHeader className="pb-3 pt-5">
                        <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-primary" />
                          Factors Influencing This Estimate
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="space-y-2.5">
                          {result.factors.map(([factor, impact], idx) => (
                            <motion.div
                              key={factor}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.3 + idx * 0.06 }}
                              className="flex items-center justify-between py-2 px-3 rounded-md bg-secondary/60"
                            >
                              <span className="text-sm font-medium text-foreground capitalize">
                                {factor}
                              </span>
                              <Badge
                                variant="outline"
                                className="text-xs font-semibold px-2 py-0.5"
                                style={{
                                  color:
                                    impact.toLowerCase().includes("high") ||
                                    impact.toLowerCase().includes("increase")
                                      ? "oklch(0.55 0.18 32)"
                                      : "oklch(0.55 0.18 160)",
                                  borderColor:
                                    impact.toLowerCase().includes("high") ||
                                    impact.toLowerCase().includes("increase")
                                      ? "oklch(0.55 0.18 32 / 0.3)"
                                      : "oklch(0.55 0.18 160 / 0.3)",
                                }}
                              >
                                {impact}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </motion.div>
            )}

            {!result && !mutation.isPending && !mutation.isError && (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center py-20 text-center gap-3"
              >
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-2">
                  <CalendarDays className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-base font-semibold text-foreground">
                  Ready to Estimate
                </p>
                <p className="text-sm text-muted-foreground max-w-xs">
                  Fill in your application details on the left and click
                  "Estimate Processing Time" to get a data-driven prediction.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
