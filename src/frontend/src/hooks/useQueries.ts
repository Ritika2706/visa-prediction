import { useMutation, useQuery } from "@tanstack/react-query";
import type {
  EDAStats,
  FeatureImportance,
  PredictionResult,
  VisaApplication,
} from "../backend.d";
import { useActor } from "./useActor";

export function useHistoricalData() {
  const { actor, isFetching } = useActor();
  return useQuery<VisaApplication[]>({
    queryKey: ["historicalData"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHistoricalData();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useEDAStats() {
  const { actor, isFetching } = useActor();
  return useQuery<EDAStats>({
    queryKey: ["edaStats"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor available");
      return actor.getEDAStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFeatureImportance() {
  const { actor, isFetching } = useActor();
  return useQuery<FeatureImportance[]>({
    queryKey: ["featureImportance"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeatureImportance();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePredictProcessingTime() {
  const { actor } = useActor();
  return useMutation<
    PredictionResult,
    Error,
    {
      visaType: string;
      country: string;
      office: string;
      submissionMonth: bigint;
    }
  >({
    mutationFn: async ({ visaType, country, office, submissionMonth }) => {
      if (!actor) throw new Error("No actor available");
      return actor.predictProcessingTime(
        visaType,
        country,
        office,
        submissionMonth,
      );
    },
  });
}
