import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface VisaApplication {
    id: bigint;
    country: string;
    office: string;
    processingDays: bigint;
    visaType: string;
    submissionMonth: bigint;
}
export interface FeatureImportance {
    feature: string;
    importancePercent: bigint;
}
export interface PredictionResult {
    minDays: bigint;
    factors: Array<[string, string]>;
    maxDays: bigint;
    confidencePercent: bigint;
    estimatedDays: bigint;
}
export interface EDAStats {
    avgByCountry: Array<[string, bigint]>;
    avgByVisaType: Array<[string, bigint, bigint]>;
    modelMetrics: [number, number, number];
    avgByMonth: Array<[bigint, bigint]>;
}
export interface backendInterface {
    getEDAStats(): Promise<EDAStats>;
    getFeatureImportance(): Promise<Array<FeatureImportance>>;
    getHistoricalData(): Promise<Array<VisaApplication>>;
    predictProcessingTime(visaType: string, country: string, office: string, submissionMonth: bigint): Promise<PredictionResult>;
}
