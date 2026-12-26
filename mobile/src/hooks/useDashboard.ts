import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";

import { Vaccination, DiaryEntry } from "../types/models";
import { getDiaryEntries } from "../services/diary.service";
import { getAllVaccinations } from "../services/vaccinations.service";

export const useDashboard = () => {
  const [vaccinations, setVaccinations] = useState<Vaccination[]>([]);
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async (isActive?: () => boolean) => {
    const canUpdate = () => !isActive || isActive();

    try {
      if (canUpdate()) {
        setLoading(true);
        setError(null);
      }

      const [vaccinationResult, diaryResult] = await Promise.all([
        getAllVaccinations(),
        getDiaryEntries(),
      ]);

      if (vaccinationResult.error) {
        throw new Error(vaccinationResult.error);
      }

      if (diaryResult.error) {
        throw new Error(diaryResult.error);
      }

      if (canUpdate()) {
        setVaccinations(vaccinationResult.data);
        setDiaryEntries(diaryResult.data);
      }
    } catch (error) {
      console.error("Dashboard loading error:", error);

      if (canUpdate()) {
        setError(
          error instanceof Error
            ? error.message
            : "Couldn't load dashboard data.",
        );
      }
    } finally {
      if (canUpdate()) {
        setLoading(false);
      }
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      void refresh(() => isActive);

      return () => {
        isActive = false;
      };
    }, [refresh]),
  );

  return {
    vaccinations,
    diaryEntries,
    loading,
    error,
    refresh,
  };
};
